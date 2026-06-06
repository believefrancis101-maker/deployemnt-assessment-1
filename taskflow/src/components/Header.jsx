import './Header.css';

export default function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <svg
            className="header-logo-icon"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
            <rect x="9" y="3" width="6" height="4" rx="1" />
            <path d="M9 14l2 2 4-4" />
          </svg>
          <h1 className="header-title">TaskFlow</h1>
        </div>
        <p className="header-subtitle">Personal Productivity Dashboard</p>
      </div>
      <div className="header-right">
        <p className="header-date">{today}</p>
        <p className="header-motivation">Stay focused. One task at a time.</p>
      </div>
    </header>
  );
}
