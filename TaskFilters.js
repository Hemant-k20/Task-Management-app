import React from 'react';

const TaskFilters = ({ filters, onChange }) => {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          placeholder="Search tasks by title or description..."
          className="w-full rounded-lg border border-ink-200 bg-white py-2.5 pl-9 pr-3 text-sm text-ink-900 placeholder:text-ink-300 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />
      </div>

      <select
        value={filters.status}
        onChange={(e) => update('status', e.target.value)}
        className="rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
      >
        <option value="All">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => update('priority', e.target.value)}
        className="rounded-lg border border-ink-200 bg-white px-3 py-2.5 text-sm text-ink-700 focus:outline-none focus:ring-2 focus:ring-teal-400"
      >
        <option value="All">All priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
};

export default TaskFilters;
