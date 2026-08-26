import React from 'react';
import { useMusicBox } from './MusicBoxProvider';

export const SelectionState: React.FC = () => {
  const { data, selectTrack } = useMusicBox();

  return (
    <div className="relative z-10 w-full max-w-4xl animate-fade-in">
      <div className="relative bg-gradient-to-b from-[#2a1f18] to-[#1a1410] border-2 border-amber-800/30 rounded-3xl p-12 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
        {/* Ornate border decoration */}
        <div className="absolute inset-4 border border-amber-700/10 rounded-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.05)_0%,_transparent_60%)] pointer-events-none" />
        
        <div className="text-center mb-12 relative">
          <div className="text-7xl mb-6 drop-shadow-[0_0_30px_rgba(251,191,36,0.2)]">🎠</div>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-amber-200 tracking-wide mb-3">
            The Enchanted Music Box
          </h1>
          <p className="text-sm text-amber-200/40 font-serif italic">
            Choose your story to begin
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-500/30" />
            <div className="w-2 h-2 bg-amber-500/30 rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-500/30" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {data?.songs.map((song: any, idx: number) => (
            <button
              key={song.id}
              onClick={() => selectTrack(idx)}
              className="group relative bg-gradient-to-b from-[#2a1f18] to-[#1a1410] border border-amber-800/20 rounded-2xl p-8 hover:border-amber-700/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(251,191,36,0.1)] hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-amber-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Vintage ornament */}
              <div className="absolute top-4 right-4 text-amber-500/20 group-hover:text-amber-500/40 transition-colors duration-300">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
                </svg>
              </div>
              
              <div className="text-center relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🎭</div>
                <h3 className="text-xl font-serif font-bold text-amber-200 group-hover:text-amber-100 transition-colors">
                  {song.title}
                </h3>
                <p className="text-sm text-amber-200/40 font-serif italic mt-1">
                  {song.artist}
                </p>
                <div className="mt-6 text-[10px] tracking-[0.4em] text-amber-500/30 uppercase">
                  Chapter {idx + 1}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};