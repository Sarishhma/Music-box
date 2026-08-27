// import React, { useState, useRef, useEffect } from 'react';
// import Snowfall from 'react-snowfall';
// import { useMusic } from '../hooks/useMusic';
// import { Song } from '../types/music';

// export const SnowGlobePlayer: React.FC = () => {
//   const { data, isLoading, isError } = useMusic();
//   const [currentIndex, setCurrentIndex] = useState<number>(0);
//   const [isPlaying, setIsPlaying] = useState<boolean>(false);
//   const [currentTime, setCurrentTime] = useState<number>(0);
//   const [duration, setDuration] = useState<number>(0);
//   const [gameState, setGameState] = useState<'selection' | 'playing'>('selection');
//   const [showStoryTitle, setShowStoryTitle] = useState<boolean>(false);
//   const [curtainOpen, setCurtainOpen] = useState<boolean>(false);
//   const [showControls, setShowControls] = useState<boolean>(true);
//   const [lidOpen, setLidOpen] = useState<boolean>(false);
//   const [glowIntensity, setGlowIntensity] = useState<number>(0);
//   const [sparkleCount, setSparkleCount] = useState<number>(0);

//   const audioRef = useRef<HTMLAudioElement | null>(null);
//   const currentSong: Song | undefined = data?.songs[currentIndex];

//   // Auto-hide controls after 5 seconds
//   useEffect(() => {
//     if (isPlaying) {
//       const timer = setTimeout(() => setShowControls(false), 5000);
//       return () => clearTimeout(timer);
//     } else {
//       setShowControls(true);
//     }
//   }, [isPlaying, currentIndex]);

//   // Auto-play next song when one ends
//   useEffect(() => {
//     if (!audioRef.current) return;
    
//     const handleEnded = () => {
//       setCurtainOpen(false);
//       setIsPlaying(false);
//       setLidOpen(false);
      
//       setTimeout(() => {
//         const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
//         setCurrentIndex(nextIdx);
//         startMagic();
//       }, 1500);
//     };
    
//     audioRef.current.addEventListener('ended', handleEnded);
//     return () => {
//       audioRef.current?.removeEventListener('ended', handleEnded);
//     };
//   }, [currentIndex, data]);

//   // Magical ambient effects
//   useEffect(() => {
//     if (isPlaying) {
//       const interval = setInterval(() => {
//         setGlowIntensity(Math.random() * 0.3 + 0.7);
//         setSparkleCount(Math.floor(Math.random() * 30) + 20);
//       }, 2000);
//       return () => clearInterval(interval);
//     }
//   }, [isPlaying]);

//   const startMagic = () => {
//     setGameState('playing');
//     setLidOpen(true);
//     setCurtainOpen(true);
//     setIsPlaying(true);
//     setShowStoryTitle(true);
//     setShowControls(true);
    
//     if (audioRef.current) {
//       audioRef.current.currentTime = 0;
//       audioRef.current.play().catch(() => setIsPlaying(false));
//     }
    
//     setTimeout(() => setShowStoryTitle(false), 4000);
//     setTimeout(() => setShowControls(false), 5000);
//   };

//   const selectTrack = (idx: number) => {
//     setCurrentIndex(idx);
//     startMagic();
//   };

//   const togglePlay = () => {
//     if (!audioRef.current) return;
    
//     if (!isPlaying) {
//       setIsPlaying(true);
//       setCurtainOpen(true);
//       setLidOpen(true);
//       setShowControls(true);
//       audioRef.current.play().catch(() => setIsPlaying(false));
//     } else {
//       setIsPlaying(false);
//       setCurtainOpen(false);
//       setLidOpen(false);
//       setShowControls(true);
//       audioRef.current.pause();
//     }
//   };

//   const playNextTrack = () => {
//     setCurtainOpen(false);
//     setLidOpen(false);
//     setIsPlaying(false);
    
//     setTimeout(() => {
//       const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
//       setCurrentIndex(nextIdx);
//       startMagic();
//     }, 1500);
//   };

//   const playPrevTrack = () => {
//     setCurtainOpen(false);
//     setLidOpen(false);
//     setIsPlaying(false);
    
//     setTimeout(() => {
//       const prevIdx = (currentIndex - 1 + (data?.songs.length || 1)) % (data?.songs.length || 1);
//       setCurrentIndex(prevIdx);
//       startMagic();
//     }, 1500);
//   };

//   const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const targetTime = parseFloat(e.target.value);
//     if (audioRef.current) {
//       audioRef.current.currentTime = targetTime;
//       setCurrentTime(targetTime);
//     }
//   };

//   const formatTime = (timeInSec: number): string => {
//     if (isNaN(timeInSec) || timeInSec === 0) return '0:00';
//     const minutes = Math.floor(timeInSec / 60);
//     const seconds = Math.floor(timeInSec % 60);
//     return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
//   };

//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-[#0a0618] text-purple-200">
//         <div className="flex flex-col items-center gap-8">
//           <div className="relative w-32 h-32">
//             <div className="absolute inset-0 border-[3px] border-purple-400/10 border-t-purple-400 rounded-full animate-spin" />
//             <div className="absolute inset-0 border-[3px] border-purple-400/5 border-b-purple-300 rounded-full animate-spin-slow" />
//             <div className="absolute inset-0 flex items-center justify-center">
//               <div className="w-4 h-4 bg-purple-400 rounded-full animate-pulse shadow-[0_0_40px_rgba(167,139,250,0.6)]" />
//             </div>
//           </div>
//           <div className="animate-pulse text-sm tracking-[0.4em] font-serif text-purple-300/60">
//             ✦ Weaving the magic... ✦
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (isError || !data?.songs.length) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-[#0a0618] text-rose-400">
//         <div className="text-center p-12 rounded-3xl bg-rose-950/20 border border-rose-800/20 backdrop-blur-sm">
//           <div className="text-6xl mb-6">🌙</div>
//           <p className="font-serif text-lg tracking-wide text-rose-300/80">
//             The magic has faded...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0618] text-slate-100 p-4 sm:p-8 select-none relative overflow-hidden">
      
//       {/* Mystical Ambient Background */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(88,28,135,0.3)_0%,_transparent_70%)]" />
//         <div className="absolute top-1/4 left-1/4 w-[45%] h-[45%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow" />
//         <div className="absolute bottom-1/4 right-1/4 w-[45%] h-[45%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse-slow-delayed" />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-500/5 rounded-full blur-[150px]" />
        
//         {/* Floating mystical particles */}
//         {[...Array(30)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute rounded-full bg-purple-400/20 animate-float-particle"
//             style={{
//               width: Math.random() * 4 + 2 + 'px',
//               height: Math.random() * 4 + 2 + 'px',
//               left: Math.random() * 100 + '%',
//               top: Math.random() * 100 + '%',
//               animationDelay: Math.random() * 10 + 's',
//               animationDuration: Math.random() * 15 + 10 + 's',
//               opacity: Math.random() * 0.5 + 0.1,
//             }}
//           />
//         ))}
//       </div>

//       {/* Audio Engine */}
//       {currentSong && (
//         <audio
//           ref={audioRef}
//           src={currentSong.audioUrl}
//           onPlay={() => setIsPlaying(true)}
//           onPause={() => setIsPlaying(false)}
//           onTimeUpdate={() => audioRef.current && setCurrentTime(audioRef.current.currentTime)}
//           onLoadedMetadata={() => audioRef.current && setDuration(audioRef.current.duration)}
//           onEnded={() => playNextTrack()}
//         />
//       )}

//       {/* SELECTION STATE - Magical Grimoire Menu */}
//       {gameState === 'selection' && (
//         <div className="relative z-10 w-full max-w-4xl animate-fade-in">
//           <div className="relative bg-gradient-to-b from-[#1a0e2e] to-[#0a0618] border-2 border-purple-600/20 rounded-3xl p-12 shadow-[0_0_80px_rgba(88,28,135,0.3)]">
//             {/* Ornate mystical border */}
//             <div className="absolute inset-4 border border-purple-500/10 rounded-2xl pointer-events-none" />
//             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(167,139,250,0.05)_0%,_transparent_60%)] pointer-events-none" />
            
//             {/* Mystical corner runes */}
//             <div className="absolute top-6 left-6 text-purple-400/20 text-2xl">✦</div>
//             <div className="absolute top-6 right-6 text-purple-400/20 text-2xl">✦</div>
//             <div className="absolute bottom-6 left-6 text-purple-400/20 text-2xl">✦</div>
//             <div className="absolute bottom-6 right-6 text-purple-400/20 text-2xl">✦</div>
            
//             <div className="text-center mb-12 relative">
//               <div className="text-8xl mb-6 drop-shadow-[0_0_60px_rgba(167,139,250,0.3)] animate-float-slow">🔮</div>
//               <h1 className="text-5xl sm:text-6xl font-serif font-bold bg-gradient-to-r from-purple-300 via-violet-300 to-purple-300 bg-clip-text text-transparent tracking-wide mb-3">
//                 The Enchanted Grimoire
//               </h1>
//               <p className="text-sm text-purple-300/40 font-serif italic">
//                 Choose a tale to awaken the magic
//               </p>
//               <div className="mt-6 flex justify-center gap-4">
//                 <div className="w-16 h-px bg-gradient-to-r from-transparent to-purple-500/30" />
//                 <div className="w-2 h-2 bg-purple-500/30 rounded-full shadow-[0_0_10px_rgba(167,139,250,0.3)]" />
//                 <div className="w-16 h-px bg-gradient-to-l from-transparent to-purple-500/30" />
//               </div>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {data?.songs.map((song, idx) => (
//                 <button
//                   key={song.id}
//                   onClick={() => selectTrack(idx)}
//                   className="group relative bg-gradient-to-b from-[#1a0e2e] to-[#0a0618] border border-purple-600/20 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_60px_rgba(167,139,250,0.15)] hover:-translate-y-2 hover:scale-[1.02]"
//                 >
//                   <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
//                   {/* Mystical ornament */}
//                   <div className="absolute top-4 right-4 text-purple-400/20 group-hover:text-purple-400/40 transition-colors duration-300">
//                     <svg className="w-4 h-4 animate-spin-slow" viewBox="0 0 24 24" fill="currentColor">
//                       <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
//                     </svg>
//                   </div>
                  
//                   <div className="text-center relative z-10">
//                     <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6">
//                       {idx % 2 === 0 ? '🌙' : '✨'}
//                     </div>
//                     <h3 className="text-xl font-serif font-bold text-purple-200 group-hover:text-purple-100 transition-colors">
//                       {song.title}
//                     </h3>
//                     <p className="text-sm text-purple-300/40 font-serif italic mt-1">
//                       {song.artist}
//                     </p>
//                     <div className="mt-6 text-[10px] tracking-[0.4em] text-purple-400/30 uppercase">
//                       ✦ Chapter {idx + 1} ✦
//                     </div>
//                     <div className="mt-3 flex justify-center gap-1">
//                       {[...Array(3)].map((_, i) => (
//                         <div key={i} className="w-1 h-1 rounded-full bg-purple-400/20 group-hover:bg-purple-400/40 transition-colors" />
//                       ))}
//                     </div>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* PLAYING STATE - Mystical Theatre */}
//       {gameState === 'playing' && (
//         <div className="relative z-10 w-full max-w-5xl">
          
//           <div className="relative w-full aspect-[16/11] flex flex-col items-center justify-center">
            
//             {/* Magical Portal Frame */}
//             <div className="relative w-full aspect-[16/9] rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(88,28,135,0.4)] border-2 border-purple-600/20">
              
//               {/* Mystical interior */}
//               <div className="absolute inset-0 bg-gradient-to-b from-[#1a0e2e] to-[#0a0618]" />
              
//               {/* Ornate inner border with magical glow */}
//               <div className="absolute inset-2 border border-purple-500/10 rounded-[1.8rem] pointer-events-none" />
//               <div className="absolute inset-4 border border-purple-500/5 rounded-[1.6rem] pointer-events-none" />
//               <div className={`absolute inset-0 transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
//                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,_rgba(167,139,250,0.15)_0%,_transparent_60%)]" style={{ opacity: glowIntensity }} />
//               </div>

//               {/* Lid - Mystical portal */}
//               <div className={`absolute inset-0 bg-gradient-to-b from-[#1a0e2e] to-[#0a0618] z-50 transition-all duration-[2000ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-bottom ${lidOpen ? 'scale-y-0' : 'scale-y-100'}`}>
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <div className="text-purple-400/10 text-9xl animate-pulse-slow">🔮</div>
//                 </div>
//                 <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />
//                 <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-purple-400/10 to-transparent" />
//               </div>

//               {/* Stage Background - Starry cosmos */}
//               <div className="absolute inset-0 bg-gradient-to-b from-[#0a0618] via-[#160b2a] to-[#0a0618]">
//                 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(0,0,0,0.6)_100%)]" />
                
//                 {/* Cosmic stars */}
//                 {[...Array(50)].map((_, i) => (
//                   <div
//                     key={i}
//                     className="absolute rounded-full bg-white/40 animate-twinkle"
//                     style={{
//                       width: Math.random() * 2 + 1 + 'px',
//                       height: Math.random() * 2 + 1 + 'px',
//                       left: Math.random() * 100 + '%',
//                       top: Math.random() * 100 + '%',
//                       animationDelay: Math.random() * 5 + 's',
//                       animationDuration: Math.random() * 3 + 2 + 's',
//                     }}
//                   />
//                 ))}
//               </div>

//               {/* Mystical Curtains - Left with cosmic texture */}
//               <div className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#1a0e2e] via-[#2d1b4e] to-[#1a0e2e] z-40 transition-all duration-[2500ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${curtainOpen ? '-translate-x-full' : 'translate-x-0'}`}>
//                 <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_transparent_0px,_rgba(88,28,135,0.1)_15px,_transparent_30px)]" />
//                 <div className="absolute right-0 inset-y-0 w-20 bg-gradient-to-l from-purple-600/20 to-transparent" />
//                 <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0a0618] to-transparent" />
//                 <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-purple-400/10" />
//                 {/* Silver thread */}
//                 <div className="absolute right-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-400/5 to-transparent" />
//               </div>

//               {/* Mystical Curtains - Right */}
//               <div className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#1a0e2e] via-[#2d1b4e] to-[#1a0e2e] z-40 transition-all duration-[2500ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${curtainOpen ? 'translate-x-full' : 'translate-x-0'}`}>
//                 <div className="absolute inset-0 bg-[repeating-linear-gradient(270deg,_transparent_0px,_rgba(88,28,135,0.1)_15px,_transparent_30px)]" />
//                 <div className="absolute left-0 inset-y-0 w-20 bg-gradient-to-r from-purple-600/20 to-transparent" />
//                 <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#0a0618] to-transparent" />
//                 <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-purple-400/10" />
//                 <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-400/5 to-transparent" />
//               </div>

//               {/* Curtain Top Valance */}
//               <div className={`absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-[#1a0e2e] via-[#2d1b4e] to-[#1a0e2e] z-50 transition-all duration-[2500ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${curtainOpen ? '-translate-y-full' : 'translate-y-0'}`}>
//                 <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,_transparent_0px,_rgba(88,28,135,0.05)_15px,_transparent_30px)]" />
//                 <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-b from-transparent to-[#0a0618]" />
//                 {/* Crystal fringe */}
//                 <div className="absolute bottom-0 inset-x-0 flex justify-around px-8">
//                   {[...Array(15)].map((_, i) => (
//                     <div key={i} className="w-0.5 h-8 bg-purple-400/10 animate-pulse" style={{ animationDelay: i * 0.1 + 's' }} />
//                   ))}
//                 </div>
//                 <div className="absolute bottom-0 inset-x-0 h-px bg-purple-400/20" />
//               </div>

//               {/* Image Content with mystical overlay */}
//               <div className="absolute inset-0 overflow-hidden">
//                 <img
//                   src="/music1.jpg"
//                   alt="Enchanted Story"
//                   className={`w-full h-full object-cover transition-transform duration-[10000ms] ease-in-out ${isPlaying ? 'scale-105' : 'scale-100'}`}
//                 />
//               </div>

//               {/* Magical Light Effects */}
//               <div className={`absolute inset-0 transition-opacity duration-1000 ${isPlaying ? 'opacity-100' : 'opacity-0'}`}>
//                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,_rgba(167,139,250,0.2)_0%,_transparent_60%)]" />
//                 <div className="absolute top-0 left-1/4 w-1/2 h-full bg-gradient-to-b from-purple-300/5 via-transparent to-transparent animate-light-sweep" />
//                 <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-purple-600/10 to-transparent" />
//               </div>

//               {/* Particles and Magic Effects */}
//               {isPlaying && (
//                 <>
//                   <Snowfall
//                     snowflakeCount={200}
//                     color="#c4b5fd"
//                     style={{ position: 'absolute', width: '100%', height: '100%', zIndex: 10 }}
//                     radius={[0.5, 3.5]}
//                     speed={[0.1, 1.2]}
//                     wind={[-0.2, 0.2]}
//                   />
                  
//                   {/* Floating Magical Orbs */}
//                   <div className="absolute top-[25%] left-[15%] w-4 h-4 bg-purple-300 rounded-full animate-float-gold shadow-[0_0_40px_rgba(167,139,250,0.8)] z-20">
//                     <div className="absolute inset-0 rounded-full bg-purple-200 animate-ping opacity-50" />
//                   </div>
//                   <div className="absolute top-[40%] right-[20%] w-3 h-3 bg-violet-400 rounded-full animate-float-purple shadow-[0_0_30px_rgba(139,92,246,0.8)] z-20">
//                     <div className="absolute inset-0 rounded-full bg-violet-300 animate-ping opacity-40" />
//                   </div>
//                   <div className="absolute bottom-[30%] left-[35%] w-3 h-3 bg-fuchsia-400 rounded-full animate-float-gold shadow-[0_0_25px_rgba(232,121,249,0.6)] z-20">
//                     <div className="absolute inset-0 rounded-full bg-fuchsia-300 animate-ping opacity-40" />
//                   </div>
//                   <div className="absolute top-[15%] right-[25%] w-5 h-5 bg-indigo-300 rounded-full animate-float-purple shadow-[0_0_50px_rgba(129,140,248,0.7)] z-20">
//                     <div className="absolute inset-0 rounded-full bg-indigo-200 animate-ping opacity-30" />
//                   </div>
                  
//                   {/* Sparkle trail */}
//                   {[...Array(sparkleCount)].map((_, i) => (
//                     <div
//                       key={i}
//                       className="absolute rounded-full bg-white/60 animate-sparkle"
//                       style={{
//                         width: Math.random() * 2 + 1 + 'px',
//                         height: Math.random() * 2 + 1 + 'px',
//                         left: Math.random() * 100 + '%',
//                         top: Math.random() * 100 + '%',
//                         animationDelay: Math.random() * 3 + 's',
//                         animationDuration: Math.random() * 2 + 1 + 's',
//                       }}
//                     />
//                   ))}
//                 </>
//               )}

//               {/* Story Title Overlay - Magical */}
//               {showStoryTitle && (
//                 <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
//                   <div className="bg-[#0a0618]/80 backdrop-blur-md rounded-3xl px-20 py-14 border border-purple-500/20 shadow-[0_0_80px_rgba(88,28,135,0.5)] animate-title-fade">
//                     <div className="text-center">
//                       <div className="flex items-center justify-center gap-3 mb-6">
//                         <div className="w-8 h-px bg-gradient-to-r from-transparent to-purple-400/30" />
//                         <div className="text-[10px] font-serif tracking-[0.5em] text-purple-400/50 uppercase">
//                           ✦ Chapter {currentIndex + 1} ✦
//                         </div>
//                         <div className="w-8 h-px bg-gradient-to-l from-transparent to-purple-400/30" />
//                       </div>
//                       <h2 className="text-5xl sm:text-7xl font-serif font-bold bg-gradient-to-r from-purple-300 via-violet-200 to-purple-300 bg-clip-text text-transparent tracking-wide drop-shadow-[0_0_60px_rgba(167,139,250,0.3)]">
//                         {currentSong?.title}
//                       </h2>
//                       <div className="mt-8 flex items-center justify-center gap-6">
//                         <div className="h-px w-24 bg-gradient-to-r from-transparent to-purple-500/20" />
//                         <div className="text-base text-purple-300/40 font-serif italic">
//                           {currentSong?.artist || 'Unknown'}
//                         </div>
//                         <div className="h-px w-24 bg-gradient-to-l from-transparent to-purple-500/20" />
//                       </div>
//                       <div className="mt-6 flex justify-center gap-2">
//                         {[...Array(5)].map((_, i) => (
//                           <div key={i} className="w-1 h-1 rounded-full bg-purple-400/30 animate-pulse" style={{ animationDelay: i * 0.15 + 's' }} />
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Story Progression - Magical orbs */}
//               <div className="absolute top-6 left-1/2 -translate-x-1/2 flex gap-4 z-30">
//                 {data?.songs.map((_, idx) => (
//                   <div
//                     key={idx}
//                     className={`relative w-2 h-2 rounded-full transition-all duration-500 ${
//                       idx === currentIndex 
//                         ? 'bg-purple-400 shadow-[0_0_20px_rgba(167,139,250,0.8)]' 
//                         : idx < currentIndex 
//                           ? 'bg-purple-400/40' 
//                           : 'bg-purple-400/10'
//                     }`}
//                   >
//                     {idx === currentIndex && (
//                       <div className="absolute inset-0 rounded-full animate-ping bg-purple-400/30" />
//                     )}
//                   </div>
//                 ))}
//               </div>

//               {/* Mystical Reflection */}
//               <div className="absolute inset-0 pointer-events-none z-20">
//                 <div className="absolute top-[5%] left-[10%] w-[80%] h-[15%] bg-gradient-to-r from-purple-500/5 via-purple-400/5 to-transparent rounded-[100%] blur-2xl" />
//               </div>
//             </div>

//             {/* Controls - Mystical Style */}
//             <div className={`w-full bg-gradient-to-b from-[#1a0e2e] to-[#0a0618] border-2 border-purple-600/20 rounded-3xl p-6 backdrop-blur-xl shadow-2xl flex flex-col gap-4 relative overflow-hidden mt-6 transition-all duration-1000 ${
//               showStoryTitle ? 'opacity-0 translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
//             }`}>
              
//               <div className="absolute inset-2 border border-purple-500/10 rounded-2xl pointer-events-none" />
//               <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(167,139,250,0.05),_transparent_60%)] pointer-events-none" />
              
//               {/* Mystical decoration */}
//               <div className="absolute top-4 right-6 text-purple-400/10 animate-spin-slow">
//                 <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
//                 </svg>
//               </div>
//               <div className="absolute bottom-4 left-6 text-purple-400/5 animate-spin-slow" style={{ animationDirection: 'reverse' }}>
//                 <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
//                 </svg>
//               </div>

//               {/* Player Controls */}
//               <div className="flex items-center justify-between relative z-10 px-4">
                
//                 <button
//                   onClick={playPrevTrack}
//                   className="p-3 text-purple-400/30 hover:text-purple-400 transition-all duration-300 cursor-pointer active:scale-95 hover:bg-purple-500/10 rounded-full"
//                   aria-label="Previous Story"
//                 >
//                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
//                   </svg>
//                 </button>

//                 <button
//                   onClick={togglePlay}
//                   className="relative w-20 h-20 bg-gradient-to-br from-purple-400 via-violet-500 to-indigo-600 text-[#0a0618] rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(167,139,250,0.3)] hover:shadow-[0_0_80px_rgba(167,139,250,0.5)] transition-all duration-300 active:scale-95 cursor-pointer border-2 border-purple-400/20"
//                   aria-label="Play or Pause"
//                 >
//                   <div className={`absolute inset-0 rounded-full border-2 border-purple-400/10 transition-all duration-1000 ${isPlaying ? 'animate-spin-slow' : 'opacity-0'}`} />
//                   <div className="absolute inset-[-4px] rounded-full border border-purple-400/5 animate-pulse" />
                  
//                   {isPlaying ? (
//                     <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
//                       <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
//                     </svg>
//                   ) : (
//                     <svg className="w-8 h-8 fill-current translate-x-0.5" viewBox="0 0 24 24">
//                       <path d="M8 5v14l11-7z"/>
//                     </svg>
//                   )}
//                 </button>

//                 <button
//                   onClick={playNextTrack}
//                   className="p-3 text-purple-400/30 hover:text-purple-400 transition-all duration-300 cursor-pointer active:scale-95 hover:bg-purple-500/10 rounded-full"
//                   aria-label="Next Story"
//                 >
//                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
//                     <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
//                   </svg>
//                 </button>
//               </div>

//               {/* Progress Bar - Mystical */}
//               <div className="flex flex-col gap-2 relative z-10 px-6">
//                 <div className="relative">
//                   <input
//                     type="range"
//                     min={0}
//                     max={duration || 100}
//                     value={currentTime}
//                     onChange={handleSeek}
//                     className="w-full h-1.5 bg-purple-500/10 accent-purple-400 rounded-full appearance-none cursor-pointer transition-all"
//                   />
//                   <div 
//                     className="absolute top-0 left-0 h-1.5 rounded-full bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 transition-all"
//                     style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
//                   />
//                 </div>
//                 <div className="flex justify-between text-[11px] text-purple-400/30 font-serif tracking-wide">
//                   <span>{formatTime(currentTime)}</span>
//                   <span>{formatTime(duration)}</span>
//                 </div>
//               </div>

//               {/* Story Selection - Mystical */}
//               <div className="mt-2 pt-4 border-t border-purple-500/10 relative z-10 px-4">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-[10px] font-serif tracking-[0.4em] text-purple-400/30 uppercase">
//                     ✦ Choose Your Tale ✦
//                   </h3>
//                   <div className="flex gap-1">
//                     {data?.songs.map((_, idx) => (
//                       <div
//                         key={idx}
//                         className={`w-4 h-0.5 rounded-full transition-all duration-300 ${
//                           idx === currentIndex ? 'bg-purple-400/60 shadow-[0_0_10px_rgba(167,139,250,0.3)]' : 'bg-purple-400/10'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                 </div>
                
//                 <div className="flex flex-wrap gap-2 justify-center">
//                   {data?.songs.map((song, idx) => {
//                     const isSelected = idx === currentIndex;
//                     return (
//                       <button
//                         key={song.id}
//                         onClick={() => selectTrack(idx)}
//                         className={`px-4 py-2 rounded-full text-xs transition-all duration-300 cursor-pointer border ${
//                           isSelected
//                             ? 'bg-gradient-to-r from-purple-500/20 to-violet-500/10 text-purple-200 border-purple-400/30 shadow-[0_0_30px_rgba(167,139,250,0.15)]'
//                             : 'text-purple-400/30 hover:text-purple-300 hover:bg-purple-500/10 border-purple-400/10 hover:border-purple-400/20'
//                         }`}
//                       >
//                         <span className="font-serif">{idx + 1}. {song.title}</span>
//                       </button>
//                     );
//                   })}
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       )}

//       {/* Custom Animations */}
//       <style>{`
//         @keyframes fade-in {
//           from { opacity: 0; transform: translateY(30px) scale(0.98); }
//           to { opacity: 1; transform: translateY(0) scale(1); }
//         }
        
//         @keyframes float-slow {
//           0%, 100% { transform: translateY(0) rotate(0deg); }
//           50% { transform: translateY(-10px) rotate(3deg); }
//         }
        
//         @keyframes pulse-slow {
//           0%, 100% { opacity: 0.3; transform: scale(1); }
//           50% { opacity: 0.6; transform: scale(1.1); }
//         }
        
//         @keyframes pulse-slow-delayed {
//           0%, 100% { opacity: 0.2; transform: scale(1); }
//           50% { opacity: 0.5; transform: scale(1.15); }
//         }
        
//         @keyframes float-particle {
//           0%, 100% { 
//             transform: translateY(0) translateX(0); 
//             opacity: 0;
//           }
//           10% { opacity: 1; }
//           90% { opacity: 1; }
//           100% { 
//             transform: translateY(-100vh) translateX(50px); 
//             opacity: 0;
//           }
//         }
        
//         @keyframes float-gold {
//           0%, 100% { 
//             transform: translateY(0) translateX(0) scale(1); 
//             opacity: 0.4;
//           }
//           50% { 
//             transform: translateY(-20px) translateX(10px) scale(1.4); 
//             opacity: 1;
//           }
//         }
        
//         @keyframes float-purple {
//           0%, 100% { 
//             transform: translateY(0) translateX(0) scale(1); 
//             opacity: 0.3;
//           }
//           50% { 
//             transform: translateY(15px) translateX(-8px) scale(0.7); 
//             opacity: 0.9;
//           }
//         }
        
//         @keyframes light-sweep {
//           0%, 100% { 
//             transform: translateX(-15%) skewX(-20deg); 
//             opacity: 0.1;
//           }
//           50% { 
//             transform: translateX(15%) skewX(-20deg); 
//             opacity: 0.3;
//           }
//         }
        
//         @keyframes title-fade {
//           0% { 
//             opacity: 0; 
//             transform: scale(0.9);
//             filter: blur(20px);
//           }
//           15% { 
//             opacity: 1; 
//             transform: scale(1.05);
//             filter: blur(0);
//           }
//           75% { 
//             opacity: 1; 
//             transform: scale(1);
//           }
//           100% { 
//             opacity: 0; 
//             transform: scale(1.05);
//             filter: blur(15px);
//           }
//         }
        
//         @keyframes spin-slow {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
        
//         @keyframes twinkle {
//           0%, 100% { opacity: 0.2; transform: scale(1); }
//           50% { opacity: 1; transform: scale(1.5); }
//         }
        
//         @keyframes sparkle {
//           0%, 100% { opacity: 0; transform: scale(0); }
//           50% { opacity: 1; transform: scale(1); }
//         }
        
//         .animate-fade-in { animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
//         .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
//         .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
//         .animate-pulse-slow-delayed { animation: pulse-slow-delayed 5s ease-in-out infinite; }
//         .animate-float-particle { animation: float-particle 20s linear infinite; }
//         .animate-float-gold { animation: float-gold 4s ease-in-out infinite; }
//         .animate-float-purple { animation: float-purple 5s ease-in-out infinite; }
//         .animate-light-sweep { animation: light-sweep 3s ease-in-out infinite; }
//         .animate-title-fade { animation: title-fade 4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; }
//         .animate-spin-slow { animation: spin-slow 10s linear infinite; }
//         .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
//         .animate-sparkle { animation: sparkle 2s ease-in-out infinite; }
        
//         input[type="range"]::-webkit-slider-thumb {
//           -webkit-appearance: none;
//           width: 14px;
//           height: 14px;
//           background: radial-gradient(circle at 30% 30%, #a78bfa, #7c3aed);
//           border-radius: 50%;
//           border: 2px solid #4c1d95;
//           box-shadow: 0 0 20px rgba(167, 139, 250, 0.4);
//           cursor: pointer;
//           transition: all 0.2s;
//         }
        
//         input[type="range"]::-webkit-slider-thumb:hover {
//           transform: scale(1.15);
//           box-shadow: 0 0 35px rgba(167, 139, 250, 0.6);
//         }
        
//         input[type="range"]::-moz-range-thumb {
//           width: 14px;
//           height: 14px;
//           background: radial-gradient(circle at 30% 30%, #a78bfa, #7c3aed);
//           border-radius: 50%;
//           border: 2px solid #4c1d95;
//           box-shadow: 0 0 20px rgba(167, 139, 250, 0.4);
//           cursor: pointer;
//         }
        
//         ::-webkit-scrollbar {
//           width: 4px;
//         }
        
//         ::-webkit-scrollbar-track {
//           background: transparent;
//         }
        
//         ::-webkit-scrollbar-thumb {
//           background: rgba(167, 139, 250, 0.2);
//           border-radius: 2px;
//         }
//       `}</style>
//     </div>
//   );
// };