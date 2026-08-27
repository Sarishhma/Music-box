import React from 'react';
import Snowfall from 'react-snowfall';
import { useMusicBox } from './MusicBoxProvider';
import { Curtains } from './Curtain';
import { ControlPanel } from './ControlPannel';

export const MusicBoxCase: React.FC = () => {
  const { 
    curtainOpen, 
    isPlaying, 
    currentSong, 
    currentIndex, 
    showStoryTitle, 
    data 
  } = useMusicBox();

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black z-0">
      
      {/* Full screen video - covers everything */}
      <div className="absolute inset-0">
        <video
          src="/snowglobe1.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* HIDDEN WATERMARK / TRADEMARK OVERLAY */}
      {isPlaying && (
        <div className="absolute bottom-4 right-4 w-48 h-16 bg-gradient-to-r from-[#0a0a12]/90 via-[#0a0a12]/70 to-transparent opacity-60 z-20 backdrop-blur-sm" />
      )}

      {/* Very subtle vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_60%,_rgba(0,0,0,0.4)_100%)] pointer-events-none" />

      {/* Ornate inner border */}
      <div className="absolute inset-4 border border-amber-600/20 rounded-[1.5rem] pointer-events-none shadow-[inset_0_0_30px_rgba(251,191,36,0.08)]" />
      <div className="absolute inset-8 border border-amber-500/10 rounded-[1.2rem] pointer-events-none" />

      {/* Curtains - z-30 (below control panel) */}
      {/* These close when paused, open when playing */}
      <Curtains curtainOpen={curtainOpen} />

      {/* Animated Lighting Effects */}
      <div className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(251,191,36,0.08)_0%,_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,_rgba(192,132,252,0.05)_0%,_transparent_50%)]" />
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-amber-200/10 via-transparent to-transparent animate-light-sweep" />
      </div>

      {/* Particles and Snow */}
      {isPlaying && (
        <>
          <Snowfall
            snowflakeCount={150}
            color="#fff8e7"
            style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 10 }}
            radius={[0.5, 3]}
            speed={[0.2, 1.5]}
            wind={[-0.3, 0.3]}
          />
          
          {/* Floating Fairy Lights */}
          <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-amber-300 rounded-full animate-float-gold shadow-[0_0_25px_rgba(251,191,36,0.8)] z-20" />
          <div className="absolute top-[45%] right-[30%] w-2 h-2 bg-purple-300 rounded-full animate-float-purple shadow-[0_0_20px_rgba(192,132,252,0.8)] z-20" />
          <div className="absolute bottom-[35%] left-[40%] w-2 h-2 bg-pink-300 rounded-full animate-float-gold shadow-[0_0_15px_rgba(244,114,182,0.8)] z-20" />
          <div className="absolute top-[20%] right-[20%] w-3 h-3 bg-amber-100 rounded-full animate-float-purple shadow-[0_0_30px_rgba(254,243,199,0.9)] z-20" />
          
          {/* Additional magical particles */}
          <div className="absolute top-[60%] left-[70%] w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.8)] z-20" />
          <div className="absolute top-[15%] left-[50%] w-1.5 h-1.5 bg-amber-200 rounded-full animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.8)] z-20" />
          <div className="absolute top-[25%] left-[65%] w-2 h-2 bg-purple-200 rounded-full animate-pulse shadow-[0_0_15px_rgba(192,132,252,0.6)] z-20" />
          <div className="absolute bottom-[20%] left-[80%] w-2 h-2 bg-pink-200 rounded-full animate-pulse shadow-[0_0_15px_rgba(244,114,182,0.6)] z-20" />
          
          {/* Mystical floating orbs */}
          <div className="absolute top-[40%] left-[85%] w-4 h-4 border border-amber-300/30 rounded-full animate-float-gold z-20" />
          <div className="absolute top-[50%] left-[10%] w-3 h-3 border border-purple-300/30 rounded-full animate-float-purple z-20" />
        </>
      )}

 {/* Story Title Overlay - IMPROVED */}
{showStoryTitle && (
  <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
    <div className="relative bg-gradient-to-br from-[#1a1410]/70 to-[#0d0a07]/70 rounded-3xl px-20 py-14 border border-amber-400/40 shadow-[0_0_100px_rgba(251,191,36,0.3),0_0_40px_rgba(0,0,0,0.9)] animate-title-disappear">
      {/* Decorative borders */}
      <div className="absolute inset-3 border border-amber-400/20 rounded-2xl pointer-events-none" />
      
      {/* Mystical glow */}
      <div className="absolute -inset-2 bg-gradient-to-r from-amber-400/20 via-purple-400/10 to-amber-400/20 rounded-[2rem] blur-xl pointer-events-none" />
      
      <div className="relative text-center">
        <div className="text-[10px] font-serif tracking-[0.5em] text-amber-300/60 uppercase mb-4">
          ✦ Chapter {currentIndex + 1} ✦
        </div>
        
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400/60" />
          <div className="w-2 h-2 rotate-45 bg-amber-400/50" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400/60" />
        </div>
        
        <h2 className="text-4xl sm:text-6xl font-serif font-bold italic text-transparent bg-clip-text bg-gradient-to-b from-amber-100 to-amber-300 tracking-wide drop-shadow-[0_0_40px_rgba(251,191,36,0.3)] mb-4" style={{ fontFamily: 'cursive, serif' }}>
          {currentSong?.title}
        </h2>
        
        <div className="flex items-center justify-center gap-6">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-400/40" />
          <div className="text-base text-amber-200/60 font-serif italic">
            {currentSong?.artist || 'Unknown Artist'}
          </div>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-400/40" />
        </div>
        
        {/* Mystical sparkles around title */}
        <div className="absolute top-2 left-2 w-2 h-2 bg-amber-300 rounded-full animate-pulse" />
        <div className="absolute top-2 right-2 w-2 h-2 bg-purple-300 rounded-full animate-pulse" />
        <div className="absolute bottom-2 left-2 w-2 h-2 bg-pink-300 rounded-full animate-pulse" />
        <div className="absolute bottom-2 right-2 w-2 h-2 bg-amber-200 rounded-full animate-pulse" />
        
        <div className="absolute top-1/2 left-0 -translate-x-1/2 w-3 h-3 border border-amber-400/30 rounded-full animate-pulse" />
        <div className="absolute top-1/2 right-0 translate-x-1/2 w-3 h-3 border border-amber-400/30 rounded-full animate-pulse" />
      </div>
    </div>
  </div>
)}
      {/* Story Progression - Music box cylinder pins */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {data?.songs.map((_: any, idx: number) => (
          <div
            key={idx}
            className={`w-1.5 h-4 rounded-full transition-all duration-500 ${
              idx === currentIndex 
                ? 'bg-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.8)]' 
                : idx < currentIndex 
                  ? 'bg-amber-500/40' 
                  : 'bg-amber-500/10'
            }`}
          />
        ))}
      </div>

      {/* Glass Reflection */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-[5%] left-[10%] w-[80%] h-[15%] bg-gradient-to-r from-white/8 via-white/4 to-transparent rounded-[100%] blur-2xl" />
        <div className="absolute bottom-[15%] right-[20%] w-[50%] h-[8%] bg-gradient-to-l from-white/4 via-white/2 to-transparent rounded-[100%] blur-3xl" />
        <div className="absolute top-0 left-1/3 w-1/4 h-full bg-gradient-to-r from-transparent via-purple-300/3 to-transparent" />
      </div>
      
      {/* Control Panel - Footer - Always on top */}
      <div className="absolute bottom-0 left-0 right-0 z-50">
        <ControlPanel />
      </div>

      {/* Ambient outer glow when playing */}
      <div className={`absolute -inset-4 pointer-events-none transition-opacity duration-1000 ${
        isPlaying ? 'opacity-40' : 'opacity-0'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-transparent to-purple-500/20 blur-3xl" />
      </div>
    </div>
  );
};