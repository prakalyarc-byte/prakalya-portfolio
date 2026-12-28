'use client';
import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, sourceUrl } from '@/content/projects';

type Zone = {
  name: string;
  temperature_c: number;
  humidity_pct: number;
  co2_ppm: number;
  occupants: number;
  pmv: number;
};
type Sample = {
  hour: number;
  occupied: boolean;
  outdoor_c: number;
  facility_energy_j: number;
  facility_demand_w: number;
  carbon_g_per_kwh: number;
  current_heating_c: number;
  current_cooling_c: number;
  zones: Zone[];
};
type ReplayData = {
  baseline: Sample[];
  optimized: Sample[];
  events: {
    sampleIndex: number;
    hour: number;
    heating_c: number;
    cooling_c: number;
    valid: boolean;
    applied: boolean;
    violations: string[];
  }[];
  provenance: { model: string };
};

export default function Replay() {
  const [data, setData] = useState<ReplayData | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [zone, setZone] = useState(1);
  useEffect(() => {
    const abort = new AbortController();
    fetch('/data/eco-replay.json', { signal: abort.signal })
      .then((r) => {
        if (!r.ok) throw new Error();
        return r.json();
      })
      .then((d) => {
        setData(d);
        setError(false);
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setError(true);
      });
    return () => abort.abort();
  }, [retry]);
  useEffect(() => {
    if (!playing || !data) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((v) => (v + 4) % data.optimized.length);
    }, 220);
    return () => clearInterval(timer);
  }, [playing, data]);
  if (error)
    return (
      <div className="empty-state">
        The recorded replay could not load.{' '}
        <button className="text-link" onClick={() => setRetry((v) => v + 1)}>
          Try again
        </button>
      </div>
    );
  if (!data)
    return (
      <div className="experiment-loading" role="status">
        Opening the recorded simulation…
      </div>
    );
  const current = data.optimized[index];
  const baseline = data.baseline[index];
  const z = current.zones[zone];
  const event = data.events.findLast((e) => e.sampleIndex <= index);
  const max = Math.max(
    ...data.baseline.map((s) => s.facility_demand_w),
    ...data.optimized.map((s) => s.facility_demand_w),
  );
  const line = (samples: Sample[]) =>
    samples
      .map(
        (s, i) => `${(i / (samples.length - 1)) * 900},${185 - (s.facility_demand_w / max) * 160}`,
      )
      .join(' ');
  return (
    <div className="replay-demo">
      <div className="demo-status">
        <span className="status-dot" /> RECORDED SIMULATION
        <span>EnergyPlus 25.1 / {data.provenance.model}</span>
      </div>
      <div className="replay-readouts">
        <div>
          <span className="eyebrow">OUTDOOR</span>
          <strong>
            {current.outdoor_c.toFixed(1)}
            <small>°C</small>
          </strong>
        </div>
        <div>
          <span className="eyebrow">{z.name}</span>
          <strong>
            {z.temperature_c.toFixed(1)}
            <small>°C</small>
          </strong>
        </div>
        <div>
          <span className="eyebrow">OCCUPANCY</span>
          <strong>{current.occupied ? 'Occupied' : 'Unoccupied'}</strong>
        </div>
        <div>
          <span className="eyebrow">PMV · SELECTED ZONE</span>
          <strong>{z.pmv.toFixed(2)}</strong>
        </div>
      </div>
      <div className="chart-label">
        <span>Facility electricity demand / kW</span>
        <span>
          <i className="legend-line baseline" />
          Baseline <i className="legend-line" />
          Optimized
        </span>
      </div>
      <svg
        className="replay-chart"
        viewBox="0 0 900 220"
        role="img"
        aria-label={`Recorded facility demand comparison. At sample ${index + 1}, baseline ${(baseline.facility_demand_w / 1000).toFixed(2)} kilowatts and optimized ${(current.facility_demand_w / 1000).toFixed(2)} kilowatts.`}
      >
        <path className="chart-grid" d="M0 25H900M0 80H900M0 135H900M0 190H900" />
        <polyline
          points={line(data.baseline)}
          fill="none"
          stroke="var(--muted)"
          strokeWidth="1.6"
          opacity=".55"
        />
        <polyline
          points={line(data.optimized)}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.8"
        />
        <line
          x1={(index / 671) * 900}
          x2={(index / 671) * 900}
          y1="10"
          y2="195"
          stroke="var(--ink)"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <text x="0" y="216">
          SAMPLE 1
        </text>
        <text x="806" y="216">
          SAMPLE 672
        </text>
      </svg>
      <label className="sr-only" htmlFor="replay-position">
        Recorded simulation sample
      </label>
      <input
        className="timeline-scrubber"
        id="replay-position"
        type="range"
        min={0}
        max={data.optimized.length - 1}
        value={index}
        onChange={(e) => {
          setIndex(Number(e.target.value));
          setPlaying(false);
        }}
        aria-valuetext={`Sample ${index + 1} of 672, recorded hour ${current.hour}`}
      />
      <div className="replay-controls">
        <div>
          <button className="button button-small" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? 'Pause' : 'Play replay'}
          </button>
          <button
            className="icon-button"
            aria-label="Previous recorded sample"
            onClick={() => {
              setPlaying(false);
              setIndex((v) => Math.max(0, v - 1));
            }}
          >
            <ChevronLeft size={17} />
          </button>
          <button
            className="icon-button"
            aria-label="Next recorded sample"
            onClick={() => {
              setPlaying(false);
              setIndex((v) => Math.min(671, v + 1));
            }}
          >
            <ChevronRight size={17} />
          </button>
          <button
            className="icon-button"
            aria-label="Reset replay"
            onClick={() => {
              setIndex(0);
              setPlaying(false);
            }}
          >
            <RotateCcw size={16} />
          </button>
        </div>
        <span className="mono">
          SAMPLE {index + 1} / 672 · HOUR {current.hour}
        </span>
        <label className="select-label">
          Zone
          <select aria-label="Zone" value={zone} onChange={(e) => setZone(Number(e.target.value))}>
            {current.zones.map((z, i) => (
              <option value={i} key={z.name}>
                {z.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="demo-detail-grid">
        <div>
          <span className="eyebrow">CURRENT SAMPLE</span>
          <dl className="data-list">
            <div>
              <dt>Heating / cooling setpoint</dt>
              <dd>
                {current.current_heating_c.toFixed(1)} / {current.current_cooling_c.toFixed(1)} °C
              </dd>
            </div>
            <div>
              <dt>Interval electricity · baseline / optimized</dt>
              <dd>
                {(baseline.facility_energy_j / 3600000).toFixed(3)} /{' '}
                {(current.facility_energy_j / 3600000).toFixed(3)} kWh
              </dd>
            </div>
            <div>
              <dt>Grid intensity</dt>
              <dd>{current.carbon_g_per_kwh.toFixed(0)} gCO₂/kWh</dd>
            </div>
            <div>
              <dt>Selected zone · CO₂ / people</dt>
              <dd>
                {z.co2_ppm.toFixed(0)} ppm / {z.occupants.toFixed(1)}
              </dd>
            </div>
          </dl>
        </div>
        <div className="recorded-event">
          <span className="eyebrow">
            {event
              ? `LATEST RECORDED DECISION · SAMPLE ${event.sampleIndex + 1}`
              : 'NO PRIOR RECORDED DECISION'}
          </span>
          {event && (
            <>
              <h4>
                {event.valid ? 'Validation passed' : 'Validation rejected'} →{' '}
                {event.applied ? 'applied' : 'not applied'}
              </h4>
              <p>
                {event.heating_c.toFixed(1)}°C heating / {event.cooling_c.toFixed(1)}°C cooling
              </p>
              {event.violations.length > 0 && <p>{event.violations.join('; ')}</p>}
            </>
          )}
          <p className="small-note">
            The audit records telemetry, proposed setpoints and validation outcomes. It contains no
            model reasoning to replay.
          </p>
        </div>
      </div>
      <details className="demo-disclosure">
        <summary>Read the recorded trade-off and control boundaries</summary>
        <p>
          853.05 → 850.05 kWh (0.35% reduction). Comfort compliance: 99.24% → 98.03%. The stored
          comfort_budget_pass flag is false; thermal_comfort_pass is true. Estimated savings: £0.84
          at £0.28/kWh. One building, one London weather week, operational carbon only.
        </p>
        <p>
          Tools: inspect_model, read_telemetry, read_runtime_errors, evaluate_action,
          apply_setpoints, compare_runs. The implementation includes occupancy bounds, movement
          limits, a 2°C deadband, single-use tokens and baseline restoration. Current provider
          defaults differ from this replay.
        </p>
      </details>
      <a
        className="source-link"
        href={sourceUrl(projects[0], 'web/demo-run.json')}
        target="_blank"
        rel="noreferrer"
      >
        Original recorded simulation <ArrowUpRight size={13} />
      </a>
    </div>
  );
}
