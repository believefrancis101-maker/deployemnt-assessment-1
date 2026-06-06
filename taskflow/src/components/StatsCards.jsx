import './StatsCards.css';

const cards = [
  {
    key: 'total',
    label: 'Total Tasks',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
      </svg>
    ),
    color: 'accent',
  },
  {
    key: 'completed',
    label: 'Completed',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    color: 'success',
  },
  {
    key: 'remaining',
    label: 'Remaining',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: 'warning',
  },
];

export default function StatsCards({ total, completed, remaining }) {
  const values = { total, completed, remaining };

  return (
    <div className="stats-cards">
      {cards.map((card) => (
        <div key={card.key} className={`stats-card stats-card--${card.color}`}>
          <div className={`stats-card-icon stats-card-icon--${card.color}`}>
            {card.icon}
          </div>
          <div className="stats-card-info">
            <span className="stats-card-label">{card.label}</span>
            <span className="stats-card-value">{values[card.key]}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
