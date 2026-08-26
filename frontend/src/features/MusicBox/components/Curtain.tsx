import React from 'react';

interface CurtainsProps {
  curtainOpen: boolean;
}

export const Curtains: React.FC<CurtainsProps> = ({ curtainOpen }) => {
  return (
    <>
      {/* Curtains - Left */}
      <div className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-40 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? '-translate-x-full' : 'translate-x-0'}`}>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,_transparent_0px,_rgba(0,0,0,0.15)_15px,_transparent_30px)]" />
        <div className="absolute right-0 inset-y-0 w-16 bg-gradient-to-l from-[#b91c1c]/60 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#450a0a] to-transparent" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-amber-500/20" />
      </div>

      {/* Curtains - Right */}
      <div className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#7f1d1d] via-[#991b1b] to-[#7f1d1d] z-40 transition-all duration-[2000ms] ease-in-out ${curtainOpen ? 'translate-x-full' : 'translate-x-0'}`}>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(270deg,_transparent_0px,_rgba(0,0,0,0.15)_15px,_transparent_30px)]" />
        <div className="absolute left-0 inset-y-0 w-16 bg-gradient-to-r from-[#b91c1c]/60 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#450a0a] to-transparent" />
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
        <div className="absolute bottom-0 inset-x-0 h-px bg-amber-500/30" />
      </div>
    </>
  );
};