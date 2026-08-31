import React from 'react';

const EmptyState = ({ title, description, actionLabel, onAction, icon }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-ink-200 bg-white/60 py-14 px-6 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600">
      {icon || (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
    <h3 className="font-display text-lg font-semibold text-ink-900">{title}</h3>
    {description && <p className="max-w-sm text-sm text-ink-400">{description}</p>}
    {actionLabel && onAction && (
      <button
        onClick={onAction}
        className="mt-2 rounded-lg bg-ink-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-ink-700"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export default EmptyState;
