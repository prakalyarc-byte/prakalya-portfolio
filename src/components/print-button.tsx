'use client';
import { Printer } from 'lucide-react';
export function PrintButton() {
  return (
    <button className="button button-secondary" onClick={() => window.print()}>
      Print summary
      <Printer size={15} />
    </button>
  );
}
