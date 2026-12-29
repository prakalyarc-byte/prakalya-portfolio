'use client';
import { useState } from 'react';
import { useExhibitClock } from '@/lib/use-exhibit-clock';
import { ArrowRight, ArrowUpRight, Play, Pause, RotateCcw } from 'lucide-react';
import { projects, sourceUrl } from '@/content/projects';
const p = projects[2];
const root = 'backend/src/main/java/com/campusmarketplace/';
const actions = [
  {
    name: 'Browse products',
    request: 'GET /api/items?keyword=desk&page=0&size=12',
    file: 'controller/ItemController.java',
    rule: 'Public read. The service applies search specifications and page bounds.',
  },
  {
    name: 'Open a listing',
    request: 'GET /api/items/42',
    file: 'controller/ItemController.java',
    rule: 'Public read. Return the item or a not-found response.',
  },
  {
    name: 'Edit an owned listing',
    request: 'PUT /api/items/42',
    file: 'controller/ItemController.java',
    rule: 'Authenticated request. Validate the DTO and verify listing ownership in the service.',
  },
  {
    name: 'Save an item',
    request: 'POST /api/wishlist/42',
    file: 'controller/WishlistController.java',
    rule: 'Authenticated request. Associate the saved item with the current user.',
  },
];
const stepNames = [
  'React interface',
  'Typed API client',
  'Spring controller',
  'Rules & authorization',
  'Repository → MySQL',
  'Response → interface',
];
const stepDescriptions = [
  'A visitor’s action becomes a typed application request. The data in this walkthrough is fictional and no marketplace backend is contacted.',
  'The frontend API module sends the HTTP request and attaches authentication where available.',
  'Spring maps the route. Write DTOs use Bean Validation before service processing.',
  '',
  'Spring Data JPA accesses the relational schema. Flyway defines and versions the underlying tables.',
  'The controller returns a typed response; React uses it to update the current interface.',
];
const sourceFiles = [
  'frontend/src/pages/BrowsePage.tsx',
  'frontend/src/api/catalog.ts',
  root + 'controller/ItemController.java',
  root + 'service/ItemService.java',
  'backend/src/main/resources/db/migration/V1__initial_schema.sql',
  root + 'controller/ItemController.java',
];
const entities = [
  {
    name: 'users',
    desc: 'Account, profile and role. One user can own many items and save many wishlist entries.',
    relations: 'users 1 → many items · users 1 → many wishlists',
  },
  {
    name: 'items',
    desc: 'Listing data with seller and category references. Images and wishlists reference an item.',
    relations: 'items many → 1 users · items many → 1 categories',
  },
  {
    name: 'categories',
    desc: 'The reusable category associated with each listing.',
    relations: 'categories 1 → many items',
  },
  {
    name: 'item_images',
    desc: 'Image records linked to their listing.',
    relations: 'items 1 → many item_images',
  },
  {
    name: 'wishlists',
    desc: 'A user-to-item saved relationship. Each user/item pair is unique.',
    relations: 'users many ↔ many items, through wishlists',
  },
];
export default function RequestDemo() {
  const [action, setAction] = useState(0);
  const [step, setStep] = useState(0);
  const [play, setPlay] = useState(false);
  const [entity, setEntity] = useState(1);
  useExhibitClock('.request-demo', play, 1250, () => setStep((s) => (s + 1) % 6));
  return (
    <div className="request-demo">
      <div className="demo-status">
        <span className="status-dot" /> REPRESENTATIVE REQUEST WALKTHROUGH
        <span>Fictional item #42 / browser-side only</span>
      </div>
      <div className="demo-selectors">
        <button
          className="lab-reset"
          aria-label="Reset request exhibit"
          onClick={() => {
            setAction(0);
            setStep(0);
            setPlay(false);
            setEntity(1);
          }}
        >
          <RotateCcw size={16} /> Reset request exhibit
        </button>
        <label className="select-label">
          Application action
          <select
            aria-label="Application action"
            value={action}
            onChange={(e) => {
              setAction(Number(e.target.value));
              setStep(0);
            }}
          >
            {actions.map((a, i) => (
              <option value={i} key={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <code className="request-address">{actions[action].request}</code>
      </div>
      <div className="request-flow" role="group" aria-label="Follow the application request">
        {stepNames.map((name, i) => (
          <button
            key={name}
            className={step === i ? 'active' : ''}
            onClick={() => {
              setStep(i);
              setPlay(false);
            }}
            aria-pressed={step === i}
          >
            <span>0{i + 1}</span>
            {name}
            {i < 5 && <ArrowRight size={15} />}
          </button>
        ))}
      </div>
      <div className="request-explanation" aria-live="polite">
        <span className="eyebrow">REQUEST LAYER / 0{step + 1}</span>
        <h3>{stepNames[step]}</h3>
        <p>{step === 3 ? actions[action].rule : stepDescriptions[step]}</p>
        <a
          className="source-link"
          href={sourceUrl(p, step === 2 ? root + actions[action].file : sourceFiles[step])}
          target="_blank"
          rel="noreferrer"
        >
          Open the implementation <ArrowUpRight size={13} />
        </a>
      </div>
      <div className="demo-controls">
        <button className="button button-small" onClick={() => setPlay(!play)}>
          {play ? <Pause size={14} /> : <Play size={14} />}{' '}
          {play ? 'Pause trace' : 'Animate request'}
        </button>
        <button
          className="icon-button"
          aria-label="Reset request trace"
          onClick={() => {
            setStep(0);
            setPlay(false);
          }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
      <div className="entity-explorer">
        <div>
          <span className="eyebrow">THE RELATIONAL LAYER</span>
          <h4>Five entities. Connected.</h4>
          <div className="entity-buttons" role="group" aria-label="Explore database entities">
            {entities.map((e, i) => (
              <button
                className={entity === i ? 'active' : ''}
                key={e.name}
                onClick={() => setEntity(i)}
                aria-pressed={entity === i}
              >
                {e.name}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <span className="mono">{entities[entity].relations}</span>
          <p>{entities[entity].desc}</p>
          <a
            className="source-link"
            href={sourceUrl(p, sourceFiles[4])}
            target="_blank"
            rel="noreferrer"
          >
            Verified schema migration <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
