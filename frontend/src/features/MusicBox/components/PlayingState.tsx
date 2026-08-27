import React from 'react';
import { useMusicBox } from './MusicBoxProvider';
import { MusicBoxCase } from './MusicBoxCase';
import { ControlPanel } from './ControlPannel';


export const PlayingState: React.FC = () => {
  const { showStoryTitle } = useMusicBox();

  return (
    <div className="relative z-10 w-full max-w-5xl">
      <div className="relative w-full aspect-[16/11] flex flex-col items-center justify-center">
        <MusicBoxCase />
        
        <div className={`w-full mt-6 transition-all duration-1000 ${
          showStoryTitle ? 'opacity-0 translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}>
          {/* <ControlPanel /> */}
        </div>
      </div>
    </div>
  );
};