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
            <div className="flex items-center justify-center min-h-screen bg-[#0a0a12] text-rose-400">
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
          <div className="relative w-full min-h-screen overflow-hidden bg-[#0a0a12]">
            {/* Mystical Ambient Background */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Deep mystical gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,15,10,0.8)_0%,_rgba(10,10,18,0.95)_100%)]" />
              
              {/* Golden mystical glow - top */}
              <div className="absolute top-0 left-1/4 w-[50%] h-[40%] bg-amber-500/10 rounded-full blur-[120px] animate-pulse" />
              
              {/* Purple mystical glow - bottom right */}
              <div className="absolute bottom-0 right-1/4 w-[40%] h-[30%] bg-purple-500/8 rounded-full blur-[100px] animate-pulse" />
              
              {/* Pink mystical glow - bottom left */}
              <div className="absolute bottom-1/4 left-1/5 w-[30%] h-[25%] bg-pink-500/6 rounded-full blur-[90px] animate-pulse" />
              
              {/* Floating mystical particles */}
              <div className="absolute top-1/4 left-1/5 w-2 h-2 bg-amber-300/40 rounded-full animate-float-gold" />
              <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-purple-300/40 rounded-full animate-float-purple" />
              <div className="absolute top-1/2 left-3/4 w-2 h-2 bg-pink-300/30 rounded-full animate-float-gold" />
              <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-amber-200/30 rounded-full animate-pulse" />
              
              {/* Mystical fog layers */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,_transparent_0%,_rgba(10,10,18,0.3)_50%,_rgba(10,10,18,0.6)_100%)]" />
              <div className="absolute top-1/2 left-0 w-full h-1/2 bg-[radial-gradient(ellipse_at_bottom,_rgba(20,15,10,0.4)_0%,_transparent_70%)]" />
            </div>

            {/* Content - no padding, no constraints */}
            <div className="relative z-10">
              {gameState === 'selection' && <SelectionState />}
              {gameState === 'playing' && <PlayingState />}
            </div>
          </div>
        );
      }}
    </MusicBoxProvider>
  );
};