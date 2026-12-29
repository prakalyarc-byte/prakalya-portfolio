'use client';
import { useState } from 'react';
import { useExhibitClock } from '@/lib/use-exhibit-clock';
import Image from 'next/image';
import { ArrowUpRight, Play, Pause, RotateCcw } from 'lucide-react';
import models from '@/content/models.json';
import { projects, sourceUrl } from '@/content/projects';
const stages = [
  {
    name: '541 source records',
    text: 'The original tabular source contains 541 records. Patient-level data is excluded from this exhibit.',
  },
  {
    name: 'Preprocessing',
    text: 'The original workflow coerces numeric data and imputes medians before splitting. This creates leakage and limits the evaluation.',
  },
  {
    name: '15 selected features',
    text: 'Mutual-information selection also preceded the split. Selecting with the full dataset can inflate holdout results.',
  },
  {
    name: 'Stratified 80/20 split',
    text: 'The supplied holdout contains 109 records: 73 negative and 36 positive. StandardScaler was fitted on training data, but inner-search preprocessing was not fully isolated within folds.',
  },
  {
    name: '13 classifiers',
    text: 'The models were supplied artifacts, not retrained for this portfolio. Reusing the holdout for model selection limits its independence.',
  },
  {
    name: 'Django / Random Forest',
    text: 'The application deploys Random Forest. The separate seven-day meal planner is rule-based. The portfolio does not collect health data or perform inference.',
  },
];
const cells = [
  {
    n: 71,
    label: 'True negatives',
    text: '71 supplied negative records were classified negative.',
  },
  { n: 2, label: 'False positives', text: '2 supplied negative records were classified positive.' },
  {
    n: 6,
    label: 'False negatives',
    text: '6 supplied positive records were classified negative. This is an important limitation.',
  },
  {
    n: 30,
    label: 'True positives',
    text: '30 supplied positive records were classified positive.',
  },
];
type Metric = 'Accuracy' | 'Precision' | 'Recall' | 'F1' | 'ROC_AUC';
const meanings: Record<Metric, string> = {
  Accuracy: 'Fraction of holdout labels correctly classified.',
  Precision:
    'Among positive classifications, the fraction labeled positive in the supplied holdout.',
  Recall: 'Among positive holdout labels, the fraction identified by the classifier.',
  F1: 'Harmonic mean of positive-class precision and recall.',
  ROC_AUC: 'Ranking discrimination across thresholds; it does not establish clinical calibration.',
};
const syntheticSteps = [
  'The repository supplies a fixed synthetic positive-form example in docs/demo-inputs.json. It is not a patient record.',
  'The original Django form validates the required finite model inputs. This exhibit accepts no visitor health data.',
  'The original application orders the 15 selected features and applies its saved StandardScaler.',
  'The original application uses the supplied Random Forest artifact. No model is loaded or executed in this exhibit.',
  'The genuine repository screenshot records the positive example’s output. This replay describes that saved demonstration, not a new prediction.',
  'The original result page selects a fixed seven-day menu using rules. That component is not learned or clinically validated.',
];
export default function Observatory() {
  const [stage, setStage] = useState(0);
  const [metric, setMetric] = useState<Metric>('Accuracy');
  const [cell, setCell] = useState(2);
  const [filter, setFilter] = useState('');
  const [chart, setChart] = useState<'roc' | 'features'>('roc');
  const [replayStep, setReplayStep] = useState(0);
  const [replayPlaying, setReplayPlaying] = useState(false);
  useExhibitClock('.model-observatory', replayPlaying, 1800, () =>
    setReplayStep((value) => (value + 1) % syntheticSteps.length),
  );
  const sorted = models
    .filter((m) => m.Model.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => b[metric] - a[metric]);
  return (
    <div className="model-observatory">
      <div className="demo-status">
        <span className="status-dot" /> EDUCATIONAL / AGGREGATE EVALUATION
        <span>Supplied holdout · no public inference</span>
      </div>
      <div className="lab-guidance">
        <p>
          Compare the 13 classifiers, inspect errors and follow the recorded application workflow.
          All results are aggregate, supplied evaluation data.
        </p>
        <button
          className="lab-reset"
          aria-label="Reset model observatory"
          onClick={() => {
            setStage(0);
            setMetric('Accuracy');
            setCell(2);
            setFilter('');
            setChart('roc');
            setReplayStep(0);
            setReplayPlaying(false);
          }}
        >
          <RotateCcw size={16} /> Reset exhibit
        </button>
      </div>
      <div className="pipeline-stages" role="group" aria-label="Machine learning pipeline">
        {stages.map((s, i) => (
          <button
            className={stage === i ? 'active' : ''}
            aria-pressed={stage === i}
            onClick={() => setStage(i)}
            key={s.name}
          >
            <span>0{i + 1}</span>
            {s.name}
          </button>
        ))}
      </div>
      <p className="pipeline-explanation" aria-live="polite">
        {stages[stage].text}
      </p>
      <div className="observatory-grid">
        <div>
          <div className="chart-label">
            <h4>Models, in context.</h4>
            <label className="select-label">
              Compare
              <select
                aria-label="Compare"
                value={metric}
                onChange={(e) => setMetric(e.target.value as Metric)}
              >
                {Object.keys(meanings).map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="sr-only" htmlFor="model-filter">
            Filter classifiers
          </label>
          <input
            className="field model-filter"
            id="model-filter"
            placeholder="Filter classifiers…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            maxLength={60}
          />
          <div className="model-bars" aria-label={`Classifier comparison by ${metric}`}>
            {sorted.length ? (
              sorted.map((m) => (
                <div
                  className={`model-bar-row ${m.Model === 'Random Forest' ? 'deployed' : ''}`}
                  key={m.Model}
                >
                  <span>
                    {m.Model}
                    {m.Model === 'Random Forest' && <small>DEPLOYED</small>}
                  </span>
                  <div className="model-bar-track">
                    <span style={{ width: `${m[metric] * 100}%` }} />
                  </div>
                  <strong>{(m[metric] * 100).toFixed(2)}%</strong>
                </div>
              ))
            ) : (
              <p className="empty-state">No classifier matches that name.</p>
            )}
          </div>
          <p className="small-note">
            {meanings[metric]} The model deployed is Random Forest; the accuracy leaders are
            comparison models.
          </p>
        </div>
        <div className="confusion-panel">
          <span className="eyebrow">DEPLOYED RANDOM FOREST</span>
          <h4>Look at the errors.</h4>
          <p className="small-note">
            Confusion matrix · 109 supplied holdout records
            <br />
            Rows: actual negative / positive
            <br />
            Columns: predicted negative / positive
          </p>
          <div
            className="confusion-matrix"
            role="group"
            aria-label="Select a confusion matrix cell"
          >
            {cells.map((c, i) => (
              <button
                className={`${i === 0 || i === 3 ? 'correct' : 'incorrect'} ${cell === i ? 'selected' : ''}`}
                onClick={() => setCell(i)}
                key={c.label}
                aria-pressed={cell === i}
                aria-label={`${c.label}: ${c.n}`}
              >
                <strong>{c.n}</strong>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
          <p className="cell-explanation" aria-live="polite">
            {cells[cell].text}
          </p>
          <dl className="data-list">
            <div>
              <dt>Positive-class recall</dt>
              <dd>83.33%</dd>
            </div>
            <div>
              <dt>Positive-class precision</dt>
              <dd>93.75%</dd>
            </div>
            <div>
              <dt>ROC-AUC</dt>
              <dd>0.9680</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="evaluation-charts">
        <div className="filter-chips" role="group" aria-label="Select original evaluation chart">
          <button
            className={chart === 'roc' ? 'active' : ''}
            onClick={() => setChart('roc')}
            aria-pressed={chart === 'roc'}
          >
            Verified ROC curves
          </button>
          <button
            className={chart === 'features' ? 'active' : ''}
            onClick={() => setChart('features')}
            aria-pressed={chart === 'features'}
          >
            Forest feature importance
          </button>
        </div>
        <Image
          src={chart === 'roc' ? '/images/pcos-roc.webp' : '/images/pcos-features.webp'}
          width={1400}
          height={980}
          alt={
            chart === 'roc'
              ? 'Original aggregate ROC curves for the 13 supplied models on the existing holdout; Random Forest AUC 0.9680'
              : 'Original impurity-based Random Forest feature importance chart; importance does not establish causality'
          }
          sizes="(max-width: 700px) 100vw, 800px"
        />
        <p className="small-note">
          Original evaluation artifact.{' '}
          {chart === 'features'
            ? 'Impurity importance is not a causal or patient-level explanation.'
            : 'Curves are from the supplied holdout, not an independent clinical cohort.'}
        </p>
        <a
          className="text-link"
          href={chart === 'roc' ? '/images/pcos-roc.webp' : '/images/pcos-features.webp'}
          target="_blank"
          rel="noreferrer"
        >
          Open full-size evaluation chart <ArrowUpRight size={15} />
        </a>
      </div>
      <p className="demo-caveat">
        Not clinically validated. Pre-split imputation and supervised feature selection can inflate
        results. Model selection reused the holdout. Scores are uncalibrated; no independent
        clinical or dietary validation was performed.
      </p>
      <details className="demo-disclosure">
        <summary>Replay a predefined synthetic workflow</summary>
        <div className="demo-controls" style={{ marginTop: 20 }}>
          <button className="button button-small" onClick={() => setReplayPlaying(!replayPlaying)}>
            {replayPlaying ? <Pause size={13} /> : <Play size={13} />}
            {replayPlaying ? 'Pause saved workflow' : 'Play saved workflow'}
          </button>
          <button
            className="icon-button"
            aria-label="Reset saved ML workflow"
            onClick={() => {
              setReplayPlaying(false);
              setReplayStep(0);
            }}
          >
            <RotateCcw size={15} />
          </button>
          <span className="mono">STEP {replayStep + 1} / 6</span>
        </div>
        <p aria-live="polite">{syntheticSteps[replayStep]}</p>
        <a
          className="source-link"
          href={sourceUrl(projects[3], 'docs/demo-inputs.json')}
          target="_blank"
          rel="noreferrer"
        >
          Original synthetic example <ArrowUpRight size={12} />
        </a>
      </details>
      <a
        className="source-link"
        href={sourceUrl(projects[3], 'MODEL_CARD.md')}
        target="_blank"
        rel="noreferrer"
      >
        Model card and full methodological limitations <ArrowUpRight size={13} />
      </a>
    </div>
  );
}
