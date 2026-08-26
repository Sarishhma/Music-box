import React, { createContext, useContext, useState, useRef, useEffect, ReactNode } from 'react';
import { useMusic } from '../hooks/useMusic';
import { Song } from '../types/music';


interface MusicBoxContextType {
  data: any;
  isLoading: boolean;
  isError: boolean;
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  duration: number;
  setDuration: (duration: number) => void;
  gameState: 'selection' | 'playing';
  setGameState: (state: 'selection' | 'playing') => void;
  showStoryTitle: boolean;
  setShowStoryTitle: (show: boolean) => void;
  curtainOpen: boolean;
  setCurtainOpen: (open: boolean) => void;
  showControls: boolean;
  setShowControls: (show: boolean) => void;
  lidOpen: boolean;
  setLidOpen: (open: boolean) => void;
  audioRef: React.MutableRefObject<HTMLAudioElement | null>;
  currentSong: Song | undefined;
  startPlaying: () => void;
  selectTrack: (idx: number) => void;
  togglePlay: () => void;
  playNextTrack: () => void;
  playPrevTrack: () => void;
  handleSeek: (e: React.ChangeEvent<HTMLInputElement>) => void;
  formatTime: (timeInSec: number) => string;
}

const MusicBoxContext = createContext<MusicBoxContextType | undefined>(undefined);

export const useMusicBox = () => {
  const context = useContext(MusicBoxContext);
  if (!context) {
    throw new Error('useMusicBox must be used within a MusicBoxProvider');
  }
  return context;
};

interface MusicBoxProviderProps {
  children: (context: MusicBoxContextType) => ReactNode;
}

export const MusicBoxProvider: React.FC<MusicBoxProviderProps> = ({ children }) => {
  const { data, isLoading, isError } = useMusic();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [gameState, setGameState] = useState<'selection' | 'playing'>('selection');
  const [showStoryTitle, setShowStoryTitle] = useState<boolean>(false);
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
      // Close curtain with dramatic effect
      setCurtainOpen(false);
      setIsPlaying(false);
      setLidOpen(false);
      
      setTimeout(() => {
        const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
        setCurrentIndex(nextIdx);
        startPlaying();
      }, 1800);
    };
    
    audioRef.current.addEventListener('ended', handleEnded);
    return () => {
      audioRef.current?.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex, data]);

  const startPlaying = () => {
    // Open the lid
    setLidOpen(true);
    setGameState('playing');
    
    // Wait for lid to open then open curtains
    setTimeout(() => {
      setCurtainOpen(true);
      setIsPlaying(true);
      setShowStoryTitle(true);
      setShowControls(true);
      
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
      
      // Fade out title and controls
      setTimeout(() => setShowStoryTitle(false), 4000);
      setTimeout(() => setShowControls(false), 5000);
    }, 800);
  };

  const selectTrack = (idx: number) => {
    setCurrentIndex(idx);
    // Close curtain first if already playing
    if (isPlaying) {
      setCurtainOpen(false);
      setIsPlaying(false);
      setLidOpen(false);
      setTimeout(() => {
        startPlaying();
      }, 800);
    } else {
      startPlaying();
    }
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
    // Close curtain with dramatic effect
    setCurtainOpen(false);
    setLidOpen(false);
    setIsPlaying(false);
    
    setTimeout(() => {
      const nextIdx = (currentIndex + 1) % (data?.songs.length || 1);
      setCurrentIndex(nextIdx);
      startPlaying();
    }, 1800);
  };

  const playPrevTrack = () => {
    // Close curtain with dramatic effect
    setCurtainOpen(false);
    setLidOpen(false);
    setIsPlaying(false);
    
    setTimeout(() => {
      const prevIdx = (currentIndex - 1 + (data?.songs.length || 1)) % (data?.songs.length || 1);
      setCurrentIndex(prevIdx);
      startPlaying();
    }, 1800);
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

  const contextValue: MusicBoxContextType = {
    data,
    isLoading,
    isError,
    currentIndex,
    setCurrentIndex,
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    duration,
    setDuration,
    gameState,
    setGameState,
    showStoryTitle,
    setShowStoryTitle,
    curtainOpen,
    setCurtainOpen,
    showControls,
    setShowControls,
    lidOpen,
    setLidOpen,
    audioRef,
    currentSong,
    startPlaying,
    selectTrack,
    togglePlay,
    playNextTrack,
    playPrevTrack,
    handleSeek,
    formatTime,
  };

  return (
    <MusicBoxContext.Provider value={contextValue}>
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
      {children(contextValue)}
    </MusicBoxContext.Provider>
  );
};