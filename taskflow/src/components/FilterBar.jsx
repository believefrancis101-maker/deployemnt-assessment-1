import './FilterBar.css';

const filters = [
  { key: 'all', label: 'All Tasks' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({ currentFilter, onFilterChange, counts }) {
  return (
    <div className="filter-bar">
      <div className="filter-bar-tabs">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-bar-btn ${currentFilter === f.key ? 'filter-bar-btn--active' : ''}`}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
            <span className="filter-bar-count">{counts[f.key]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
