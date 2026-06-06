import './TaskItem.css';

const priorityConfig = {
  high: { label: 'High', className: 'priority-high' },
  medium: { label: 'Medium', className: 'priority-medium' },
  low: { label: 'Low', className: 'priority-low' },
};

export default function TaskItem({ task, onToggleComplete, onDelete }) {
  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const createdAt = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <div className="task-item-main">
        <button
          className="task-item-check"
          onClick={() => onToggleComplete(task.id)}
          aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {task.completed ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
            </svg>
          )}
        </button>
        <div className="task-item-content">
          <div className="task-item-header">
            <span className={`task-item-title ${task.completed ? 'task-item-title--done' : ''}`}>
              {task.title}
            </span>
            <span className={`task-item-priority ${priority.className}`}>
              {priority.label}
            </span>
          </div>
          {task.description && (
            <p className="task-item-description">{task.description}</p>
          )}
          <span className="task-item-date">{createdAt}</span>
        </div>
      </div>
      <button
        className="task-item-delete"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
        </svg>
      </button>
    </div>
  );
}
