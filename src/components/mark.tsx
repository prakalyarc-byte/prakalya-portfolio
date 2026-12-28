export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M7 29C-1 17 10 2 24 5c13 3 15 20 6 29M12 32C2 17 15 4 26 11c9 6 8 16 1 25M17 34C6 22 13 10 23 15c8 4 6 13 2 19M21 31c-8-6-8-14-2-13 8 1 0 9 5 11M15 4l-2 1M5 10l-2 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
