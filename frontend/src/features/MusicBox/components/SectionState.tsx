import React from 'react';
import { useMusicBox } from './MusicBoxProvider';

export const SelectionState: React.FC = () => {
  const { data, selectTrack } = useMusicBox();

  return (
    <div className="fixed inset-0 flex items-center justify-center z-20">
      {/* Mystical Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,15,10,0.6)_0%,_rgba(10,10,18,0.9)_100%)]" />
      
      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-amber-300/30 rounded-full animate-float-gold pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${Math.random() * 6 + 4}s`,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl px-4 sm:px-8">
        <div className="relative bg-gradient-to-br from-[#2a1f18]/80 to-[#1a1410]/80 backdrop-blur-xl rounded-[2rem] border border-amber-400/20 shadow-[0_0_80px_rgba(251,191,36,0.15)] overflow-hidden">
          
          {/* Decorative inner border */}
          <div className="absolute inset-3 border border-amber-400/10 rounded-[1.7rem] pointer-events-none" />
          <div className="absolute inset-6 border border-amber-400/5 rounded-[1.4rem] pointer-events-none" />
          
          {/* Golden glow inside */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[30%] bg-amber-400/10 rounded-full blur-[60px] pointer-events-none" />
          
          {/* Header */}
          <div className="relative p-8 sm:p-12 text-center">
            {/* Decorative header elements */}
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400/40" />
              <div className="w-2 h-2 rotate-45 bg-amber-400/30" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400/40" />
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-serif font-light text-amber-100 tracking-wider mb-3 drop-shadow-[0_0_30px_rgba(251,191,36,0.3)]">
              Select Your Melody
            </h1>
            
            <p className="text-xs sm:text-sm text-amber-200/40 font-light tracking-[0.4em] uppercase">
              ✦ Choose Your Story ✦
            </p>
            
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-400/20" />
              <div className="w-1.5 h-1.5 bg-amber-400/30 rounded-full" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-400/20" />
            </div>
          </div>

          {/* Track Grid */}
          <div className="relative px-6 sm:px-10 pb-8 sm:pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data?.songs.map((song: any, idx: number) => (
                <button
                  key={song.id}
                  onClick={() => selectTrack(idx)}
                  className="group relative bg-gradient-to-r from-amber-500/5 to-amber-600/5 hover:from-amber-400/10 hover:to-amber-500/10 border border-amber-400/10 hover:border-amber-400/30 rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]"
                >
                  <div className="flex items-center gap-4">
                    {/* Track Number - Styled like music box pin */}
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-amber-400/20 to-amber-600/10 group-hover:from-amber-400/30 group-hover:to-amber-500/20 flex items-center justify-center border border-amber-400/20 group-hover:border-amber-400/40 transition-all duration-300">
                      <span className="text-amber-200/60 group-hover:text-amber-100 text-sm font-serif">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    
                    {/* Track Info */}
                    <div className="flex-1 text-left">
                      <h3 className="text-amber-100 group-hover:text-white font-serif text-lg transition-colors drop-shadow-[0_0_10px_rgba(251,191,36,0.2)]">
                        {song.title}
                      </h3>
                      <p className="text-amber-200/40 text-sm font-light">
                        {song.artist}
                      </p>
                    </div>
                    
                    {/* Play Icon - Star */}
                    <div className="flex-shrink-0 text-amber-400/30 group-hover:text-amber-300 transition-all duration-300 group-hover:scale-110">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
                      </svg>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Decorative bottom */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-amber-400/20 to-transparent" />
        </div>
      </div>
    </div>
  );
};