import React from 'react';

const priorityRail = {
  High: 'bg-coral-500',
  Medium: 'bg-amber-400',
  Low: 'bg-teal-400',
};

const statusStyles = {
  Pending: 'bg-ink-100 text-ink-600',
  'In Progress': 'bg-amber-100 text-amber-800',
  Completed: 'bg-teal-100 text-teal-800',
};

const formatDate = (d) => {
  if (!d) return null;
  return new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
};

const isOverdue = (dueDate, status) => {
  if (!dueDate || status === 'Completed') return false;
  return new Date(dueDate) < new Date(new Date().toDateString());
};

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div className="group relative flex overflow-hidden rounded-xl2 border border-ink-100 bg-white shadow-card transition hover:shadow-soft">
      <span className={`w-1.5 shrink-0 ${priorityRail[task.priority]}`} aria-hidden="true" />
      <div className="flex-1 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-base font-semibold text-ink-900">{task.title}</h3>
            {task.description && (
              <p className="mt-1 line-clamp-2 text-sm text-ink-400">{task.description}</p>
            )}
          </div>
          <div className="flex shrink-0 gap-1 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
            <button
              onClick={() => onEdit(task)}
              className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink-900"
              aria-label={`Edit ${task.title}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={() => onDelete(task)}
              className="rounded-lg p-1.5 text-ink-400 hover:bg-coral-50 hover:text-coral-600"
              aria-label={`Delete ${task.title}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task, e.target.value)}
            className={`rounded-full border-0 px-2.5 py-1 text-xs font-semibold focus:ring-2 focus:ring-teal-400 ${statusStyles[task.status]}`}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <span className="rounded-full bg-ink-50 px-2.5 py-1 text-xs font-semibold text-ink-600">
            {task.priority} priority
          </span>

          {task.dueDate && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-xs font-medium ${
                overdue ? 'bg-coral-50 text-coral-600' : 'bg-ink-50 text-ink-500'
              }`}
            >
              {overdue ? 'Overdue · ' : 'Due '}
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
