import React from 'react';

const styles = {
  error: 'bg-coral-50 text-coral-700 border-coral-200',
  success: 'bg-teal-50 text-teal-700 border-teal-200',
  info: 'bg-ink-50 text-ink-700 border-ink-200',
};

const Alert = ({ type = 'error', message, onDismiss }) => {
  if (!message) return null;
  return (
    <div className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${styles[type]}`}>
      <span>{message}</span>
      {onDismiss && (
        <button onClick={onDismiss} className="shrink-0 font-semibold opacity-70 hover:opacity-100">
          Dismiss
        </button>
      )}
    </div>
  );
};

export default Alert;
