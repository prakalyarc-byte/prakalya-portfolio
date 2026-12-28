'use client';
import { disciplines } from '@/content/projects';
import { useInterest } from './providers';
export function InterestPicker() {
  const { interest, setInterest } = useInterest();
  return (
    <div className="interest-picker">
      <span className="eyebrow">YOUR LENS</span>
      <div className="filter-chips" role="group" aria-label="Personalize by engineering interest">
        {disciplines.map((d) => (
          <button
            key={d}
            className={interest === d ? 'active' : ''}
            aria-pressed={interest === d}
            onClick={() => setInterest(d)}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
