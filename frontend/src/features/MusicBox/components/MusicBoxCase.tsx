import React from 'react';
import Snowfall from 'react-snowfall';
import { useMusicBox } from './MusicBoxProvider';
import { Curtains } from './Curtain';


export const MusicBoxCase: React.FC = () => {
  const { 
    lidOpen, 
    curtainOpen, 
    isPlaying, 
    currentSong, 
    currentIndex, 
    showStoryTitle, 
    data 
  } = useMusicBox();

  return (
    <div className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] border-2 border-amber-800/30">
      
      {/* Wooden interior */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2a1f18] to-[#1a1410]" />
      
      {/* Ornate inner border */}
      <div className="absolute inset-2 border border-amber-700/10 rounded-[1.8rem] pointer-events-none" />
      <div className="absolute inset-4 border border-amber-700/5 rounded-[1.6rem] pointer-events-none" />

      {/* Lid (opens upward) */}
      <div className={`absolute inset-0 bg-gradient-to-b from-[#2a1f18] to-[#1a1410] z-50 transition-all duration-[1500ms] ease-in-out origin-bottom ${lidOpen ? 'scale-y-0' : 'scale-y-100'}`}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-amber-500/10 text-8xl">🎠</div>
        </div>
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-2 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      </div>

      {/* Stage Background */}
      <div className="absolute inset-0 bg-[#0a0a12]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(0,0,0,0.6)_100%)]" />
      </div>

      {/* Curtains */}
      <Curtains curtainOpen={curtainOpen} />

      {/* Image Content */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/music1.jpg"
          alt="Enchanted Story"
          className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-in-out ${isPlaying ? 'scale-105' : 'scale-100'}`}
        />
      </div>

      {/* Animated Lighting Effects */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,_rgba(251,191,36,0.15)_0%,_transparent_60%)]" />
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
          <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-amber-300 rounded-full animate-float-gold shadow-[0_0_25px_rgba(251,191,36,0.6)] z-20" />
          <div className="absolute top-[45%] right-[30%] w-2 h-2 bg-purple-300 rounded-full animate-float-purple shadow-[0_0_20px_rgba(192,132,252,0.6)] z-20" />
          <div className="absolute bottom-[35%] left-[40%] w-2 h-2 bg-pink-300 rounded-full animate-float-gold shadow-[0_0_15px_rgba(244,114,182,0.6)] z-20" />
          <div className="absolute top-[20%] right-[20%] w-3 h-3 bg-amber-100 rounded-full animate-float-purple shadow-[0_0_30px_rgba(254,243,199,0.7)] z-20" />
        </>
      )}

      {/* Story Title Overlay */}
      {showStoryTitle && (
        <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
          <div className="bg-[#1a1410]/80 backdrop-blur-sm rounded-3xl px-16 py-10 border border-amber-500/20 shadow-[0_0_60px_rgba(0,0,0,0.8)] animate-title-fade">
            <div className="text-center">
              <div className="text-[10px] font-serif tracking-[0.5em] text-amber-400/40 uppercase mb-4">
                ✦ Chapter {currentIndex + 1} ✦
              </div>
              <h2 className="text-4xl sm:text-6xl font-serif font-bold text-amber-200 tracking-wide drop-shadow-[0_0_40px_rgba(251,191,36,0.2)]">
                {currentSong?.title}
              </h2>
              <div className="mt-6 flex items-center justify-center gap-6">
                <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-500/30" />
                <div className="text-base text-amber-300/40 font-serif italic">
                  {currentSong?.artist || 'Unknown'}
                </div>
                <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-500/30" />
              </div>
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
                ? 'bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)]' 
                : idx < currentIndex 
                  ? 'bg-amber-500/40' 
                  : 'bg-amber-500/10'
            }`}
          />
        ))}
      </div>

      {/* Glass Reflection */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-[5%] left-[10%] w-[80%] h-[15%] bg-gradient-to-r from-white/5 via-white/5 to-transparent rounded-[100%] blur-2xl" />
      </div>
    </div>
  );
};