
import React, { useState, useRef, useEffect } from 'react';
import Snowfall from 'react-snowfall';
import { useMusic } from '../hooks/useMusic';
import { Song } from '../types/music';

export const SnowGlobePlayer: React.FC = () => {
  const { data, isLoading, isError } = useMusic();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [gameState, setGameState] = useState<'selection' | 'winding' | 'playing'>('selection');
  const [showStoryTitle, setShowStoryTitle] = useState<boolean>(false);
  const [isWinding, setIsWinding] = useState<boolean>(false);
  const [curtainOpen, setCurtainOpen] = useState<boolean>(false);
  const [showControls, setShowControls] = useState<boolean>(true);
  const [lidOpen, setLidOpen] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentSong: Song | undefined = data?.songs[currentIndex];

  // Auto-hide controls after 5 seconds
  useEffect(() => {
    if (isPlaying) {
      const timer = setTimeout(() => setShowControls(false), 5000);
      return () => clearTimeout(timer);
    } else {
      setShowControls(true);
    }
  }, [isPlaying, currentIndex]);

  // Auto-play next song when one ends
  useEffect(() => {
    if (!audioRef.current) return;
    
    const handleEnded = () => {
      setCurtainOpen(false);
      setIsPlaying(false);
      setLidOpen(false);
      
      setTimeout(() => {
        const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
        setCurrentIndex(nextIdx);
        startWinding();
      }, 1500);
    };
    
    audioRef.current.addEventListener('ended', handleEnded);
    return () => {
      audioRef.current?.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex, data]);

  const startWinding = () => {
    setGameState('winding');
    setIsWinding(true);
    setIsPlaying(false);
    setLidOpen(false);
    
    setTimeout(() => {
      setIsWinding(false);
      setGameState('playing');
      setLidOpen(true);
      setCurtainOpen(true);
      setIsPlaying(true);
      setShowStoryTitle(true);
      setShowControls(true);
      
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
      
      setTimeout(() => setShowStoryTitle(false), 4000);
      setTimeout(() => setShowControls(false), 5000);
    }, 3000);
  };

  const selectTrack = (idx: number) => {
    setCurrentIndex(idx);
    startWinding();
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (!isPlaying) {
      setIsPlaying(true);
      setCurtainOpen(true);
      setLidOpen(true);
      setShowControls(true);
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(false);
      setCurtainOpen(false);
      setLidOpen(false);
      setShowControls(true);
      audioRef.current.pause();
    }
  };

  const playNextTrack = () => {
    setCurtainOpen(false);
    setLidOpen(false);
    setIsPlaying(false);
    
    setTimeout(() => {
      const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
      setCurrentIndex(nextIdx);
      startWinding();
    }, 1500);
  };

  const playPrevTrack = () => {
    setCurtainOpen(false);
    setLidOpen(false);
    setIsPlaying(false);
    
    setTimeout(() => {
      const prevIdx = (currentIndex - 1 + (data?.songs.length || 1)) % (data?.songs.length || 1);
      setCurrentIndex(prevIdx);
      startWinding();
    }, 1500);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const formatTime = (timeInSec: number): string => {
    if (isNaN(timeInSec) || timeInSec === 0) return '0:00';
    const minutes = Math.floor(timeInSec / 60);
    const seconds = Math.floor(timeInSec % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (isLoading) {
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

      {/* Audio Engine */}
      {currentSong && (
        <audio
          ref={audioRef}
          src={currentSong.audioUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={() => audioRef.current && setCurrentTime(audioRef.current.currentTime)}
          onLoadedMetadata={() => audioRef.current && setDuration(audioRef.current.duration)}
          onEnded={() => playNextTrack()}
        />
      )}

      {/* SELECTION STATE - Vintage Music Box Menu */}
      {gameState === 'selection' && (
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
              {data?.songs.map((song, idx) => (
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
      )}

      {/* WINDING STATE - Music Box Winding Animation */}
      {gameState === 'winding' && (
        <div className="relative z-10 w-full max-w-3xl animate-fade-in">
          <div className="relative bg-gradient-to-b from-[#2a1f18] to-[#1a1410] border-2 border-amber-800/30 rounded-3xl p-12 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-4 border border-amber-700/10 rounded-2xl pointer-events-none" />
            
            <div className="text-center mb-10">
              <div className="text-7xl mb-6 drop-shadow-[0_0_40px_rgba(251,191,36,0.2)]">🔑</div>
              <h2 className="text-3xl font-serif font-bold text-amber-200 tracking-wide mb-3">
                Winding the Music Box...
              </h2>
              <p className="text-sm text-amber-200/40 font-serif italic">
                {currentSong?.title}
              </p>
            </div>

            <div className="relative w-40 h-40 mx-auto mb-10">
              {/* Music box mechanism */}
              <div className={`absolute inset-0 ${isWinding ? 'animate-winding-active' : 'animate-winding'}`}>
                <svg className="w-40 h-40" viewBox="0 0 100 100">
                  {/* Outer gear */}
                  <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(251,191,36,0.15)" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="32" fill="none" stroke="rgba(251,191,36,0.08)" strokeWidth="1" />
                  
                  {/* Gear teeth */}
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30) * Math.PI / 180;
                    const x1 = 50 + 38 * Math.cos(angle);
                    const y1 = 50 + 38 * Math.sin(angle);
                    const x2 = 50 + 45 * Math.cos(angle);
                    const y2 = 50 + 45 * Math.sin(angle);
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(251,191,36,0.2)"
                        strokeWidth="2"
                      />
                    );
                  })}
                  
                  {/* Winding key */}
                  <g className="animate-key-rotate">
                    <rect x="47" y="15" width="6" height="55" fill="url(#goldGradient)" rx="3" />
                    <circle cx="50" cy="15" r="10" fill="none" stroke="#fbbf24" strokeWidth="2" />
                    <circle cx="50" cy="15" r="4" fill="none" stroke="#fbbf24" strokeWidth="1" />
                    <circle cx="50" cy="70" r="6" fill="#fbbf24" />
                  </g>
                  
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="50%" stopColor="#fcd34d" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.1)_0%,_transparent_60%)] animate-pulse" />
            </div>

            <div className="flex items-center justify-center gap-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.15}s`, opacity: 0.3 + i * 0.1 }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PLAYING STATE - Music Box Theatre */}
      {gameState === 'playing' && (
        <div className="relative z-10 w-full max-w-5xl">
          
          <div className="relative w-full aspect-[16/11] flex flex-col items-center justify-center">
            
            {/* Music Box Case */}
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
                {/* Vintage vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(0,0,0,0.6)_100%)]" />
              </div>

              {/* Curtains - Left with Velvet Texture */}
              <div className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-40 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? '-translate-x-full' : 'translate-x-0'}`}>
                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_transparent_0px,_rgba(0,0,0,0.15)_15px,_transparent_30px)]" />
                <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-[#b91c1c]/60 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#450a0a] to-transparent" />
                {/* Gold trim */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-amber-500/20" />
              </div>

              {/* Curtains - Right */}
              <div className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-40 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? 'translate-x-full' : 'translate-x-0'}`}>
                <div className="absolute inset-0 bg-[repeating-linear-gradient(270deg,_transparent_0px,_rgba(0,0,0,0.15)_15px,_transparent_30px)]" />
                <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-[#b91c1c]/60 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#450a0a] to-transparent" />
                {/* Gold trim */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-amber-500/20" />
              </div>

              {/* Curtain Top Valance */}
              <div className={`absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-50 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? '-translate-y-full' : 'translate-y-0'}`}>
                <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,_transparent_0px,_rgba(0,0,0,0.1)_15px,_transparent_30px)]" />
                <div className="absolute bottom-0 inset-x-0 h-8 bg-gradient-to-b from-transparent to-[#450a0a]" />
                {/* Gold fringe */}
                <div className="absolute bottom-0 inset-x-0 flex justify-around px-8">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="w-0.5 h-6 bg-amber-400/20" />
                  ))}
                </div>
                {/* Gold trim */}
                <div className="absolute bottom-0 inset-x-0 h-px bg-amber-500/30" />
              </div>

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
                {data?.songs.map((_, idx) => (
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

            {/* Music Box Controls - Vintage style */}
            <div className={`w-full bg-gradient-to-b from-[#2a1f18] to-[#1a1410] border-2 border-amber-800/30 rounded-3xl p-6 backdrop-blur-xl shadow-2xl flex flex-col gap-4 relative overflow-hidden mt-6 transition-all duration-1000 ${
              showStoryTitle ? 'opacity-0 translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
            }`}>
              
              {/* Ornate inner border */}
              <div className="absolute inset-2 border border-amber-700/10 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.05),_transparent_60%)] pointer-events-none" />

              {/* Music box cylinder decoration */}
              <div className="absolute top-4 right-6 text-amber-500/10">
                <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
                </svg>
              </div>

              {/* Player Controls */}
              <div className="flex items-center justify-between relative z-10 px-4">
                
                <button
                  onClick={playPrevTrack}
                  className="p-3 text-amber-500/30 hover:text-amber-400 transition-all duration-300 cursor-pointer active:scale-95 hover:bg-amber-500/10 rounded-full"
                  aria-label="Previous Story"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
                  </svg>
                </button>

                <button
                  onClick={togglePlay}
                  className="w-20 h-20 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-[#1a1410] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.2)] hover:shadow-[0_0_60px_rgba(251,191,36,0.3)] transition-all duration-300 active:scale-95 cursor-pointer border-2 border-amber-400/20 relative"
                  aria-label="Play or Pause"
                >
                  <div className={`absolute inset-0 rounded-full border-2 border-amber-400/10 transition-all duration-1000 ${isPlaying ? 'animate-spin-slow' : 'opacity-0'}`} />
                  
                  {isPlaying ? (
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                      <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                    </svg>
                  ) : (
                    <svg className="w-8 h-8 fill-current translate-x-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  )}
                </button>

                <button
                  onClick={playNextTrack}
                  className="p-3 text-amber-500/30 hover:text-amber-400 transition-all duration-300 cursor-pointer active:scale-95 hover:bg-amber-500/10 rounded-full"
                  aria-label="Next Story"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                  </svg>
                </button>
              </div>

              {/* Progress Bar - Vintage style */}
              <div className="flex flex-col gap-2 relative z-10 px-6">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-1.5 bg-amber-500/10 accent-amber-400 rounded-full appearance-none cursor-pointer transition-all"
                />
                <div className="flex justify-between text-[11px] text-amber-500/30 font-serif tracking-wide">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Story Selection - Music box cylinder */}
              <div className="mt-2 pt-4 border-t border-amber-500/10 relative z-10 px-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[10px] font-serif tracking-[0.4em] text-amber-500/30 uppercase">
                    Choose Your Story
                  </h3>
                  <div className="flex gap-1">
                    {data?.songs.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-4 h-0.5 rounded-full transition-all duration-300 ${
                          idx === currentIndex ? 'bg-amber-500/50' : 'bg-amber-500/10'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 justify-center">
                  {data?.songs.map((song, idx) => {
                    const isSelected = idx === currentIndex;
                    return (
                      <button
                        key={song.id}
                        onClick={() => selectTrack(idx)}
                        className={`px-4 py-2 rounded-full text-xs transition-all duration-300 cursor-pointer border ${
                          isSelected
                            ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/10 text-amber-200 border-amber-500/30 shadow-[0_0_20px_rgba(251,191,36,0.1)]'
                            : 'text-amber-500/30 hover:text-amber-300 hover:bg-amber-500/10 border-amber-500/10 hover:border-amber-500/20'
                        }`}
                      >
                        <span className="font-serif">{idx + 1}. {song.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Custom Animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes winding {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(90deg); }
          50% { transform: rotate(180deg); }
          75% { transform: rotate(270deg); }
        }
        
        @keyframes key-rotate {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(10deg); }
          50% { transform: rotate(0deg); }
          75% { transform: rotate(-10deg); }
        }
        
        @keyframes float-gold {
          0%, 100% { 
            transform: translateY(0) translateX(0) scale(1); 
            opacity: 0.4;
          }
          50% { 
            transform: translateY(-15px) translateX(8px) scale(1.3); 
            opacity: 1;
          }
        }
        
        @keyframes float-purple {
          0%, 100% { 
            transform: translateY(0) translateX(0) scale(1); 
            opacity: 0.3;
          }
          50% { 
            transform: translateY(10px) translateX(-6px) scale(0.7); 
            opacity: 0.9;
          }
        }
        
        @keyframes light-sweep {
          0%, 100% { 
            transform: translateX(-10%) skewX(-20deg); 
            opacity: 0.15;
          }
          50% { 
            transform: translateX(10%) skewX(-20deg); 
            opacity: 0.4;
          }
        }
        
        @keyframes title-fade {
          0% { 
            opacity: 0; 
            transform: scale(0.95);
            filter: blur(12px);
          }
          15% { 
            opacity: 1; 
            transform: scale(1.02);
            filter: blur(0);
          }
          75% { 
            opacity: 1; 
            transform: scale(1);
          }
          100% { 
            opacity: 0; 
            transform: scale(1.03);
            filter: blur(8px);
          }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-fade-in { animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
        .animate-winding { animation: winding 1s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        .animate-winding-active { animation: winding 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        .animate-key-rotate { animation: key-rotate 0.5s ease-in-out infinite; }
        .animate-float-gold { animation: float-gold 4s ease-in-out infinite; }
        .animate-float-purple { animation: float-purple 5s ease-in-out infinite; }
        .animate-light-sweep { animation: light-sweep 3s ease-in-out infinite; }
        .animate-title-fade { animation: title-fade 4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
        .animate-spin-slow { animation: spin-slow 10s linear infinite; }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 14px;
          height: 14px;
          background: radial-gradient(circle at 30% 30%, #fbbf24, #f59e0b);
          border-radius: 50%;
          border: 2px solid #92400e;
          box-shadow: 0 0 15px rgba(251, 191, 36, 0.3);
          cursor: pointer;
          transition: all 0.2s;
        }
        
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.15);
          box-shadow: 0 0 25px rgba(251, 191, 36, 0.5);
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 14px;
          height: 14px;
          background: radial-gradient(circle at 30% 30%, #fbbf24, #f59e0b);
          border-radius: 50%;
          border: 2px solid #92400e;
          box-shadow: 0 0 15px rgba(251, 191, 36, 0.3);
          cursor: pointer;
        }
        
        ::-webkit-scrollbar {
          width: 4px;
        }
        
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(251, 191, 36, 0.2);
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};