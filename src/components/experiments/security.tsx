'use client';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import fixtures from '@/content/security-fixtures.json';
import { projects, sourceUrl } from '@/content/projects';
const stages = [
  'Scope validation',
  'Reconnaissance',
  'Analysis',
  'Confidence gating',
  'Simulated validation',
  'Post-validation analysis',
  'Report',
];
const descriptions = [
  'The original backend validates the assessment scope before starting. These bundled fixtures target loopback; this exhibit executes nothing.',
  'The fixture supplies observations. Select another scenario to inspect the recorded finding set.',
  'Structured analysis uses the available evidence. Findings and confidence values below come from the fixture and reproduced report.',
  'The standard variant gates simulated validation at confidence 0.75. The NoGating variant removes that validation threshold. Gating does not remove ambiguous findings from the report.',
  'The original pipeline records validation outcomes; the portfolio only displays their saved values.',
  'Available evidence returns to the analysis stage in the full workflow. The SingleAgent variant follows a shorter execution path.',
  'The report preserves findings, confidence, gaps and execution path. The benchmark compares these outputs with scenario labels.',
];
export default function Security() {
  const [scenarioId, setScenario] = useState(fixtures.scenarios[0].id);
  const [variant, setVariant] = useState('AARTA');
  const [stage, setStage] = useState(0);
  const scenario = fixtures.scenarios.find((s) => s.id === scenarioId)!;
  const run = fixtures.runs.find((r) => r.scenarioId === scenarioId && r.variant === variant)!;
  return (
    <div>
      <div className="demo-status">
        <span className="status-dot" /> SIMULATED / READ-ONLY
        <span>Reproduced offline · no tools or LLM</span>
      </div>
      <div className="demo-selectors">
        <button
          className="lab-reset"
          aria-label="Reset security exhibit"
          onClick={() => {
            setScenario(fixtures.scenarios[0].id);
            setVariant('AARTA');
            setStage(0);
          }}
        >
          <RotateCcw size={16} /> Reset security exhibit
        </button>
        <label className="select-label">
          Bundled scenario
          <select
            aria-label="Bundled scenario"
            value={scenarioId}
            onChange={(e) => setScenario(e.target.value)}
          >
            {fixtures.scenarios.map((s) => (
              <option value={s.id} key={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="select-label">
          Research variant
          <select
            aria-label="Research variant"
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
          >
            {['AARTA', 'AARTA-NoCoT', 'AARTA-NoGating', 'AARTA-SingleAgent'].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="workflow-stages" role="group" aria-label="Security workflow stages">
        {stages.map((s, i) => (
          <button
            key={s}
            aria-pressed={stage === i}
            onClick={() => setStage(i)}
            className={stage === i ? 'active' : ''}
          >
            <span>0{i + 1}</span>
            {s}
            {i < 6 && <ArrowRight size={14} />}
          </button>
        ))}
      </div>
      <div className="demo-detail-grid">
        <div className="workflow-explanation" aria-live="polite">
          <span className="eyebrow">STAGE 0{stage + 1}</span>
          <h3>{stages[stage]}</h3>
          <p>{descriptions[stage]}</p>
          <p className="mono small-note">
            ACTUAL EXECUTION PATH
            <br />
            {run.executionPath.join(' → ') || 'See original report source'}
          </p>
        </div>
        <div className="fixture-evidence">
          <span className="eyebrow">FIXTURE EVIDENCE / {scenario.name}</span>
          {scenario.findings.map((f) => (
            <div key={f.id}>
              <span className="mono">
                {f.id} · {f.confidence.toFixed(2)} confidence
              </span>
              <p>{f.description}</p>
              {stage === 3 && (
                <small>
                  {variant === 'AARTA-NoGating' || f.confidence >= 0.75
                    ? 'Eligible for simulated validation'
                    : 'Below the standard validation threshold'}
                </small>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="benchmark-readouts">
        <div>
          <strong>{(run.detectionRate * 100).toFixed(0)}%</strong>
          <span>Fixture-labeled finding recall</span>
        </div>
        <div>
          <strong>{(run.falsePositiveRate * 100).toFixed(0)}%</strong>
          <span>Known-negative indicators reported</span>
        </div>
        <div>
          <strong>{(run.chainAccuracy * 100).toFixed(0)}%</strong>
          <span>Exact ordered-chain agreement</span>
        </div>
      </div>
      <p className="demo-caveat">
        All four reproduced variants retain the ambiguous known-negative indicators, so the measured
        false-positive rate is 100% on these fixtures. High fixture recall does not establish useful
        detection effectiveness. No real-world generalization is claimed.
      </p>
      {stage === 4 && (
        <div className="validation-list">
          <h4>Saved validation outcomes</h4>
          {run.validation.map((v, i) => (
            <p key={i}>
              <span className="mono">{v.indicator}</span> ·{' '}
              {v.status || (v.success ? 'success' : 'not successful')}
              {v.reason ? ` · ${v.reason}` : ''}
            </p>
          ))}
        </div>
      )}
      <a
        className="source-link"
        href={sourceUrl(projects[1], 'aarta/benchmark.py')}
        target="_blank"
        rel="noreferrer"
      >
        Benchmark implementation and metric definitions <ArrowUpRight size={13} />
      </a>
    </div>
  );
}
