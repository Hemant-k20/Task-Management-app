import React from 'react';

const accentMap = {
  ink: 'bg-ink-900 text-white',
  teal: 'bg-teal-500 text-white',
  amber: 'bg-amber-400 text-ink-900',
  coral: 'bg-coral-500 text-white',
};

const StatCard = ({ label, value, sublabel, accent = 'ink' }) => (
  <div className="rounded-xl2 border border-ink-100 bg-white p-5 shadow-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{label}</p>
        <p className="mt-2 font-display text-3xl font-bold text-ink-900">{value}</p>
        {sublabel && <p className="mt-1 text-xs text-ink-400">{sublabel}</p>}
      </div>
      <span className={`h-2.5 w-2.5 rounded-full ${accentMap[accent]}`} />
    </div>
  </div>
);

export default StatCard;
