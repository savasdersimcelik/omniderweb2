export function CallFlag({ code, className }: { code: string; className?: string }) {
  if (code === "tr") return <TrFlag className={className} />;
  if (code === "de") return <DeFlag className={className} />;
  return <UsFlag className={className} />;
}

function UsFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#f8fafc" />
      <path d="M0 2h20M0 4.5h20M0 7h20M0 9.5h20M0 12h20" stroke="#e11d48" strokeWidth="1.15" />
      <rect width="8.2" height="7.2" rx="1.2" fill="#1d4ed8" />
    </svg>
  );
}

function DeFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#facc15" />
      <rect width="20" height="9.2" fill="#dc2626" />
      <rect width="20" height="4.6" fill="#111827" />
    </svg>
  );
}

function TrFlag({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 14" aria-hidden="true">
      <rect width="20" height="14" rx="2" fill="#e30a17" />
      <circle cx="8" cy="7" r="3.15" fill="#fff" />
      <circle cx="9.05" cy="7" r="2.5" fill="#e30a17" />
      <path
        fill="#fff"
        d="M11.2 8.05 12.7 6.95 11.1 6.9 10.55 5.4 10.1 6.95 8.5 7.1 10 7.95 9.45 9.4Z"
      />
    </svg>
  );
}
