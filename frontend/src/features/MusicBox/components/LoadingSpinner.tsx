import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#1a1410] text-amber-200">
      <div className="flex flex-col items-center gap-8">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-[3px] border-amber-400/10 border-t-amber-400 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse shadow-[0_0_20px_#fbbf24]" />
          </div>
        </div>
        <div className="animate-pulse text-sm tracking-[0.4em] font-serif text-amber-200/60">
          Winding the music box...
        </div>
      </div>
    </div>
  );
};