
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-surface/80 flex flex-col items-center justify-center rounded-lg z-10">
        <div className="w-12 h-12 border-4 border-blue border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-text">Generating your lesson...</p>
    </div>
  );
};
