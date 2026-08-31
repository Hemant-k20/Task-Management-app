import React from 'react';

const Loader = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-ink-400">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-teal-500" />
    <p className="text-sm font-medium">{label}</p>
  </div>
);

export default Loader;
