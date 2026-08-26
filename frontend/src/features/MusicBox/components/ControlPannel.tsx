import React from 'react';
import { useMusicBox } from './MusicBoxProvider';

export const ControlPanel: React.FC = () => {
  const {
    data,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
    playNextTrack,
    playPrevTrack,
    handleSeek,
    formatTime,
    selectTrack,
  } = useMusicBox();

  return (
    <div className="w-full relative">
      {/* Ornate Music Box Mechanism */}
      <div className="relative bg-gradient-to-b from-[#2a1f18] via-[#1a1410] to-[#0d0a07] border-2 border-amber-800/30 rounded-3xl p-8 shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden">
        
        {/* Decorative inner borders */}
        <div className="absolute inset-3 border border-amber-700/10 rounded-2xl pointer-events-none" />
        <div className="absolute inset-5 border border-amber-700/5 rounded-xl pointer-events-none" />
        
        {/* Brass plate texture */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.03)_0%,_transparent_70%)] pointer-events-none" />
        
        {/* Decorative scrollwork corners */}
        <div className="absolute top-4 left-4 text-amber-500/10">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
          </svg>
        </div>
        <div className="absolute top-4 right-4 text-amber-500/10 transform rotate-90">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
          </svg>
        </div>
        <div className="absolute bottom-4 left-4 text-amber-500/10 transform -rotate-90">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
          </svg>
        </div>
        <div className="absolute bottom-4 right-4 text-amber-500/10 transform rotate-180">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
          </svg>
        </div>

        {/* Music Box Cylinder - Decorative element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[60%] bg-gradient-to-b from-amber-500/[0.02] to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Top section: Title and cylinder pins */}
        <div className="relative z-10 flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full border border-amber-500/20 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-amber-500/10" />
            </div>
            <span className="text-[10px] font-serif tracking-[0.4em] text-amber-500/30 uppercase">
              Music Box
            </span>
          </div>
          
          {/* Cylinder pins indicator */}
          <div className="flex gap-1.5">
            {data?.songs.map((_: any, idx: number) => (
              <div
                key={idx}
                className={`h-3 w-0.5 rounded-full transition-all duration-500 ${
                  idx === currentIndex 
                    ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]' 
                    : idx < currentIndex 
                      ? 'bg-amber-500/30' 
                      : 'bg-amber-500/10'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Main Controls - Mechanical Winding Key Style */}
        <div className="relative z-10 flex items-center justify-center gap-8 mb-6">
          
          {/* Previous - Left Winding Key */}
          <button
            onClick={playPrevTrack}
            className="group relative w-14 h-14 flex items-center justify-center"
            aria-label="Previous Story"
          >
            <div className="absolute inset-0 rounded-full border border-amber-500/10 group-hover:border-amber-500/30 transition-all duration-300" />
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-amber-500/5 to-transparent group-hover:from-amber-500/10 transition-all duration-300" />
            <svg className="w-5 h-5 text-amber-500/30 group-hover:text-amber-400 transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>

          {/* Main Play/Pause - Large Winding Key */}
          <div className="relative">
            {/* Decorative gear ring */}
            <div className="absolute -inset-6 rounded-full border border-amber-500/5 animate-spin-slow" />
            <div className="absolute -inset-10 rounded-full border border-amber-500/5 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
            
            <button
              onClick={togglePlay}
              className="relative w-28 h-28 rounded-full bg-gradient-to-br from-[#2a1f18] to-[#1a1410] border-2 border-amber-500/20 shadow-[0_0_40px_rgba(251,191,36,0.1)] hover:shadow-[0_0_60px_rgba(251,191,36,0.2)] transition-all duration-500 active:scale-95 group"
              aria-label="Play or Pause"
            >
              {/* Rotating gear effect */}
              <div className={`absolute inset-2 rounded-full border border-amber-500/10 transition-all duration-1000 ${isPlaying ? 'animate-spin-slow' : 'opacity-0'}`} />
              <div className={`absolute inset-4 rounded-full border border-amber-500/5 transition-all duration-1000 ${isPlaying ? 'animate-spin-slow' : 'opacity-0'}`} style={{ animationDirection: 'reverse', animationDuration: '8s' }} />
              
              {/* Center mechanism */}
              <div className="absolute inset-6 rounded-full bg-gradient-to-br from-amber-400/10 to-amber-600/10 border border-amber-500/10 flex items-center justify-center">
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-400/20 to-transparent" />
                
                {isPlaying ? (
                  <svg className="w-10 h-10 text-amber-400 fill-current relative z-10" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                  </svg>
                ) : (
                  <svg className="w-10 h-10 text-amber-400 fill-current relative z-10 translate-x-0.5" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                )}
              </div>
              
              {/* Winding key handle */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-3 bg-gradient-to-r from-amber-500/20 via-amber-400/40 to-amber-500/20 rounded-full" />
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-3 bg-gradient-to-r from-amber-500/20 via-amber-400/40 to-amber-500/20 rounded-full" />
            </button>
          </div>

          {/* Next - Right Winding Key */}
          <button
            onClick={playNextTrack}
            className="group relative w-14 h-14 flex items-center justify-center"
            aria-label="Next Story"
          >
            <div className="absolute inset-0 rounded-full border border-amber-500/10 group-hover:border-amber-500/30 transition-all duration-300" />
            <div className="absolute inset-1 rounded-full bg-gradient-to-br from-amber-500/5 to-transparent group-hover:from-amber-500/10 transition-all duration-300" />
            <svg className="w-5 h-5 text-amber-500/30 group-hover:text-amber-400 transition-all duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
            </svg>
          </button>
        </div>

        {/* Progress Mechanism - Vintage Style */}
        <div className="relative z-10 px-4 mb-6">
          {/* Decorative track */}
          <div className="relative h-8 flex items-center">
            <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
            
            {/* Progress track with brass dots */}
            <div className="relative w-full flex items-center">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-0.5 bg-transparent accent-amber-400 rounded-full appearance-none cursor-pointer relative z-10"
              />
              
              {/* Decorative brass markers */}
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-0.5 h-1 bg-amber-500/10"
                  style={{ left: `${(i + 1) * 10}%`, top: '50%', transform: 'translateY(-50%)' }}
                />
              ))}
            </div>
          </div>
          
          <div className="flex justify-between mt-1">
            <span className="text-[10px] font-mono text-amber-500/30 tracking-wider">
              {formatTime(currentTime)}
            </span>
            <span className="text-[10px] font-mono text-amber-500/30 tracking-wider">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Story Selection - Music Box Tune Selector */}
        <div className="relative z-10 pt-4 border-t border-amber-500/10">
          <div className="flex items-center gap-4 mb-3 px-2">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-500/20" />
            <span className="text-[9px] font-serif tracking-[0.4em] text-amber-500/20 uppercase whitespace-nowrap">
              Select Tune
            </span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-500/20" />
          </div>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {data?.songs.map((song: any, idx: number) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={song.id}
                  onClick={() => selectTrack(idx)}
                  className={`group relative px-4 py-2 transition-all duration-300 ${
                    isSelected
                      ? 'text-amber-200'
                      : 'text-amber-500/30 hover:text-amber-400'
                  }`}
                >
                  {/* Selected indicator */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-amber-600/5 rounded-full border border-amber-500/20 shadow-[0_0_20px_rgba(251,191,36,0.05)]" />
                  )}
                  
                  <span className="relative font-serif text-xs tracking-wide">
                    {idx + 1}. {song.title}
                  </span>
                  
                  {/* Decorative dot */}
                  <div className={`absolute -top-1 -right-1 w-1 h-1 rounded-full transition-all duration-300 ${
                    isSelected ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]' : 'bg-amber-500/10'
                  }`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Decorative brass plate at bottom */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />
      </div>
    </div>
  );
};