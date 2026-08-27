import React from 'react';

interface CurtainsProps {
  curtainOpen: boolean;
}

export const Curtains: React.FC<CurtainsProps> = ({ curtainOpen }) => {
  return (
    <>
      {/* Curtains - Left */}
      <div className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-30 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? '-translate-x-full' : 'translate-x-0'}`}>
        {/* Fabric texture */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_transparent_0px,_rgba(0,0,0,0.1)_15px,_transparent_30px)]" />
        {/* Fold shadows */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_rgba(0,0,0,0)_0px,_rgba(0,0,0,0.1)_20px,_rgba(0,0,0,0)_40px)]" />
        {/* Edge highlight */}
        <div className="absolute right-0 inset-y-0 w-8 bg-gradient-to-l from-[#b91c1c]/40 to-transparent" />
        {/* Bottom edge shadow */}
        <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-[#450a0a]/80 to-transparent" />
      </div>

      {/* Curtains - Right */}
      <div className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-30 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? 'translate-x-full' : 'translate-x-0'}`}>
        {/* Fabric texture */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(270deg,_transparent_0px,_rgba(0,0,0,0.1)_15px,_transparent_30px)]" />
        {/* Fold shadows */}
        <div className="absolute inset-0 bg-[repeating-linear-gradient(270deg,_rgba(0,0,0,0)_0px,_rgba(0,0,0,0.1)_20px,_rgba(0,0,0,0)_40px)]" />
        {/* Edge highlight */}
        <div className="absolute left-0 inset-y-0 w-8 bg-gradient-to-r from-[#b91c1c]/40 to-transparent" />
        {/* Bottom edge shadow */}
        <div className="absolute bottom-0 inset-x-0 h-6 bg-gradient-to-t from-[#450a0a]/80 to-transparent" />
      </div>
    </>
  );
};