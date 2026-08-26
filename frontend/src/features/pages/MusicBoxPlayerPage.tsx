import React from 'react';
import { MusicBoxProvider } from '../MusicBox/components/MusicBoxProvider';
import { LoadingSpinner } from '../MusicBox/components/LoadingSpinner';
import { SelectionState } from '../MusicBox/components/SectionState';
import { PlayingState } from '../MusicBox/components/PlayingState';

export const MusicBoxPlayer: React.FC = () => {
  return (
    <MusicBoxProvider>
      {({ gameState, isLoading, isError, data }) => {
        if (isLoading) {
          return <LoadingSpinner />;
        }

        if (isError || !data?.songs.length) {
          return (
            <div className="flex items-center justify-center min-h-screen bg-[#1a1410] text-rose-400">
              <div className="text-center p-12 rounded-3xl bg-rose-950/20 border border-rose-800/20 backdrop-blur-sm">
                <div className="text-6xl mb-6">🎻</div>
                <p className="font-serif text-lg tracking-wide text-rose-300/80">
                  The music box has fallen silent...
                </p>
              </div>
            </div>
          );
        }

        return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-[#1a1410] text-slate-100 p-4 sm:p-8 select-none relative overflow-hidden">
            {/* Vintage Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(40,30,20,0.6)_0%,_transparent_70%)]" />
              <div className="absolute top-1/3 left-1/4 w-[35%] h-[35%] bg-amber-500/5 rounded-full blur-[100px]" />
              <div className="absolute bottom-1/3 right-1/4 w-[35%] h-[35%] bg-amber-500/5 rounded-full blur-[100px]" />
            </div>

            {gameState === 'selection' && <SelectionState />}
            {gameState === 'playing' && <PlayingState />}
          </div>
        );
      }}
    </MusicBoxProvider>
  );
};