// import React, { useEffect } from 'react';
// import { useMusicBox } from './MusicBoxProvider';

// export const ControlPanel: React.FC = () => {
//   const {
//     data,
//     currentIndex,
//     isPlaying,
//     currentTime,
//     duration,
//     togglePlay,
//     playNextTrack,
//     playPrevTrack,
//     handleSeek,
//     formatTime,
//     selectTrack,
//   } = useMusicBox();

//   // Auto-play next track when current finishes
//   useEffect(() => {
//     if (currentTime >= duration && duration > 0) {
//       const timer = setTimeout(() => {
//         playNextTrack();
//       }, 500);
//       return () => clearTimeout(timer);
//     }
//   }, [currentTime, duration, playNextTrack]);

//   return (
//     <div className="absolute bottom-0 left-0 right-0 z-40 pointer-events-none">
//       {/* Subtle gradient fade - barely there */}
//       <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
      
//       <div className="relative pointer-events-auto w-full">
//         <div className="w-full mx-auto">
          
//           {/* Main Control Bar - All Controls */}
//           <div className="flex flex-col items-center gap-3">
            
//             {/* Playback Controls Row - Properly Positioned */}
//             <div className="flex items-center justify-center gap-8">
              
//               {/* Previous - Golden Star Sparkle Button */}
//               <button
//                 onClick={playPrevTrack}
//                 className="group relative w-12 h-12 flex items-center justify-center"
//                 aria-label="Previous Track"
//               >
//                 <svg className="w-6 h-6 text-amber-300/70 group-hover:text-amber-300 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
//                 </svg>
//                 {/* Golden Sparkle */}
//                 <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-amber-300/50 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//               </button>

//               {/* Play/Pause - Main Golden Star Button */}
//               <button
//                 onClick={togglePlay}
//                 className="group relative w-20 h-20 flex items-center justify-center"
//                 aria-label="Play or Pause"
//               >
//                 {/* Large golden star sparkle */}
//                 <svg className="w-14 h-14 text-amber-300/80 group-hover:text-amber-300 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_20px_rgba(251,191,36,0.4)]" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
//                 </svg>
                
//                 {/* Golden Glowing effect on hover */}
//                 <div className="absolute inset-0 rounded-full bg-amber-400/15 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />
                
//                 {/* Play/Pause indicator - clear with golden tint */}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   {isPlaying ? (
//                     <svg className="w-6 h-6 text-amber-100/90" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
//                     </svg>
//                   ) : (
//                     <svg className="w-6 h-6 text-amber-100/90 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
//                       <path d="M8 5v14l11-7z"/>
//                     </svg>
//                   )}
//                 </div>
                
//                 {/* Golden Sparkles around main button */}
//                 <div className="absolute -top-1 -left-1 w-2 h-2 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//                 <div className="absolute -top-1 -right-1 w-2 h-2 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//                 <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//                 <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//               </button>

//               {/* Next - Golden Star Sparkle Button */}
//               <button
//                 onClick={playNextTrack}
//                 className="group relative w-12 h-12 flex items-center justify-center"
//                 aria-label="Next Track"
//               >
//                 <svg className="w-6 h-6 text-amber-300/70 group-hover:text-amber-300 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
//                 </svg>
//                 {/* Golden Sparkle */}
//                 <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-amber-300/50 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
//               </button>
//             </div>

//             {/* Currently Playing Song Title */}
//             <div className="text-center">
//               <div className="text-sm font-light text-amber-100/90 tracking-wide drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
//                 {data?.songs[currentIndex]?.title || 'Loading...'}
//               </div>
//             </div>

//             {/* Time Display - Between progress */}
//             <div className="flex justify-between w-full px-4">
//               <span className="text-[10px] font-mono text-amber-200/60">
//                 {formatTime(currentTime)}
//               </span>
//               <span className="text-[10px] font-mono text-amber-200/60">
//                 {formatTime(duration)}
//               </span>
//             </div>

//             {/* Progress Bar - Ultra Minimal with golden gradient */}
//             <div className="relative w-full h-4 group px-4">
//               <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-px bg-white/10">
//                 {/* Progress fill - golden gradient */}
//                 <div 
//                   className="absolute h-px bg-gradient-to-r from-amber-400/60 via-amber-300/60 to-purple-300/60 transition-all duration-300"
//                   style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
//                 />
//               </div>
              
//               {/* Invisible seek area */}
//               <input
//                 type="range"
//                 min={0}
//                 max={duration || 100}
//                 value={currentTime}
//                 onChange={handleSeek}
//                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
//               />
              
//               {/* Drag handle - appears on hover with golden color */}
//               <div 
//                 className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-amber-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
//                 style={{ left: `calc(4px + ${(currentTime / (duration || 1)) * 100}% * (100% - 8px) / 100%)` }}
//               />
//             </div>

//             {/* Track Selection - Full Width Golden Background Area */}
//             <div className="w-full">
//               <div className="w-full bg-gradient-to-r from-amber-500/20 via-amber-400/15 to-amber-500/20 backdrop-blur-md rounded-t-2xl border-t border-x border-amber-400/30 p-4 pb-0 shadow-[0_0_40px_rgba(251,191,36,0.15)]">
                
//                 {/* Section Header */}
//                 <div className="flex items-center justify-center gap-4 mb-3">
//                   <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-400/40" />
//                   <span className="text-[11px] font-serif tracking-[0.4em] text-amber-200/80 uppercase">
//                     ✦ Select Tune ✦
//                   </span>
//                   <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-400/40" />
//                 </div>
                
//                 {/* Song List - Full width horizontal scroll */}
//                 <div className="overflow-x-auto scrollbar-hide">
//                   <div className="flex gap-2 min-w-max">
//                     {data?.songs.map((song: any, idx: number) => (
//                       <button
//                         key={song.id}
//                         onClick={() => selectTrack(idx)}
//                         className={`group relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${
//                           idx === currentIndex
//                             ? 'bg-gradient-to-r from-amber-400/40 to-amber-500/30 text-amber-50 border border-amber-400/50 shadow-[0_0_25px_rgba(251,191,36,0.4)]'
//                             : 'bg-transparent text-amber-100/60 border border-amber-400/15 hover:bg-amber-400/15 hover:text-amber-100 hover:border-amber-400/40'
//                         }`}
//                       >
//                         <div className="flex items-center gap-2.5">
//                           {/* Song indicator dot */}
//                           <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                             idx === currentIndex 
//                               ? 'bg-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.9)]' 
//                               : 'bg-amber-400/40 group-hover:bg-amber-400/80'
//                           }`} />
                          
//                           <span className="font-medium tracking-wide">
//                             {idx + 1}. {song.title}
//                           </span>
                          
//                           {/* Golden sparkle on selected */}
//                           {idx === currentIndex && (
//                             <>
//                               <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-300 rounded-full animate-pulse" />
//                               <div className="absolute bottom-1 left-1 w-1 h-1 bg-amber-200 rounded-full animate-pulse" />
//                             </>
//                           )}
//                         </div>
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };


import React, { useEffect } from 'react';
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

  // Auto-play next track when current finishes
  useEffect(() => {
    if (currentTime >= duration && duration > 0) {
      const timer = setTimeout(() => {
        playNextTrack();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentTime, duration, playNextTrack]);

  return (
    <div className="absolute bottom-0 left-0 right-0 z-40 pointer-events-none">
      {/* Subtle gradient fade - barely there */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none" />
      
      <div className="relative pointer-events-auto w-full">
        <div className="w-full mx-auto">
          
          {/* Golden Background Area - Full Width - Compact */}
          <div className="w-full bg-gradient-to-r from-amber-500/15 via-amber-400/10 to-amber-500/15 backdrop-blur-md border-t border-x border-amber-400/20 px-4 sm:px-6 py-2 sm:py-3">
            
            {/* Single Row Layout - Everything in one line */}
            <div className="flex flex-col items-center gap-1.5">
              
              {/* Row 1: Song Title + Playback Controls + Progress + Time */}
              <div className="flex items-center justify-between w-full gap-4">
                
                {/* Song Title - Left */}
                <div className="flex-1 min-w-0 text-left">
                  <div className="text-xs sm:text-sm font-light text-amber-100/90 tracking-wide truncate drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                    {data?.songs[currentIndex]?.title || 'Loading...'}
                  </div>
                </div>

                {/* Playback Controls - Center */}
                <div className="flex items-center gap-3">
                  
                  {/* Previous - Star Sparkle Button */}
                  <button
                    onClick={playPrevTrack}
                    className="group relative w-8 h-8 flex items-center justify-center"
                    aria-label="Previous Track"
                  >
                    <svg className="w-4 h-4 text-amber-200/70 group-hover:text-amber-200 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
                    </svg>
                    {/* Golden Sparkle */}
                    <div className="absolute -top-0.5 -right-0.5 w-1 h-1 bg-amber-300/50 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                  </button>

                  {/* Play/Pause - Main Star Button - Smaller */}
                  <button
                    onClick={togglePlay}
                    className="group relative w-12 h-12 flex items-center justify-center"
                    aria-label="Play or Pause"
                  >
                    {/* Large star sparkle */}
                    <svg className="w-10 h-10 text-amber-300/80 group-hover:text-amber-300 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_15px_rgba(251,191,36,0.4)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2L13.5 8.5L20 9L14.5 13L16.5 19.5L12 16L7.5 19.5L9.5 13L4 9L10.5 8.5L12 2Z" />
                    </svg>
                    
                    {/* Golden Glowing effect on hover */}
                    <div className="absolute inset-0 rounded-full bg-amber-400/15 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300" />
                    
                    {/* Play/Pause indicator - clear with golden tint */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {isPlaying ? (
                        <svg className="w-5 h-5 text-amber-50" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-amber-50 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      )}
                    </div>
                    
                    {/* Golden Sparkles around main button */}
                    <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                    <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                    <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                    <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-amber-300/60 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                  </button>

                  {/* Next - Star Sparkle Button */}
                  <button
                    onClick={playNextTrack}
                    className="group relative w-8 h-8 flex items-center justify-center"
                    aria-label="Next Track"
                  >
                    <svg className="w-4 h-4 text-amber-200/70 group-hover:text-amber-200 transition-all duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
                    </svg>
                    {/* Golden Sparkle */}
                    <div className="absolute -top-0.5 -right-0.5 w-1 h-1 bg-amber-300/50 rounded-full group-hover:bg-amber-300/90 group-hover:animate-pulse transition-all" />
                  </button>
                </div>

                {/* Time Display - Right */}
                <div className="flex-1 min-w-0 text-right">
                  <div className="text-[10px] font-mono text-amber-200/60 whitespace-nowrap">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </div>
                </div>
              </div>

              {/* Row 2: Progress Bar - Full Width */}
              <div className="relative w-full h-2 group">
                <div className="absolute top-1/2 -translate-y-1/2 w-full h-px bg-white/10">
                  {/* Progress fill - golden gradient */}
                  <div 
                    className="absolute h-px bg-gradient-to-r from-amber-400/60 via-amber-300/60 to-purple-300/60 transition-all duration-300"
                    style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                  />
                </div>
                
                {/* Invisible seek area */}
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                
                {/* Drag handle - appears on hover with golden color */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 bg-amber-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                  style={{ left: `${(currentTime / (duration || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};