import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0a0a12] text-amber-200 relative overflow-hidden">
      {/* Mystical Forest Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Deep mystical gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(20,15,10,0.8)_0%,_#0a0a12_70%)]" />
        
        {/* Golden glow - top */}
        <div className="absolute top-1/4 left-1/4 w-[50%] h-[50%] bg-amber-500/8 rounded-full blur-[120px] animate-pulse-slow" />
        
        {/* Purple glow - bottom */}
        <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-purple-500/5 rounded-full blur-[120px] animate-pulse-slow-delayed" />
        
        {/* Pink glow - left */}
        <div className="absolute top-1/2 left-1/5 w-[30%] h-[30%] bg-pink-500/4 rounded-full blur-[90px] animate-pulse-slow" />
        
        {/* Fairy lights layer 1 - bright */}
        {[...Array(60)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full bg-amber-200/60 animate-twinkle"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 8 + 's',
              animationDuration: Math.random() * 4 + 2 + 's',
            }}
          />
        ))}
        
        {/* Fairy lights layer 2 - dim */}
        {[...Array(80)].map((_, i) => (
          <div
            key={`star-dim-${i}`}
            className="absolute rounded-full bg-amber-100/20 animate-twinkle"
            style={{
              width: Math.random() * 1.5 + 0.5 + 'px',
              height: Math.random() * 1.5 + 0.5 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 12 + 's',
              animationDuration: Math.random() * 6 + 3 + 's',
            }}
          />
        ))}
        
        {/* Floating mystical particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-amber-300/40 rounded-full animate-float-gold"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 6 + 's',
              animationDuration: Math.random() * 8 + 6 + 's',
            }}
          />
        ))}
        
        {/* Shooting stars - golden */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`shooting-${i}`}
            className="absolute w-1 h-1 bg-amber-200/40 rounded-full animate-shooting-star"
            style={{
              left: Math.random() * 70 + 10 + '%',
              top: Math.random() * 30 + 5 + '%',
              animationDelay: Math.random() * 15 + 10 + 's',
            }}
          />
        ))}
      </div>

      {/* Loading Content */}
      <div className="flex flex-col items-center gap-10 relative z-10">
        {/* Golden Music Box Spinner */}
        <div className="relative w-32 h-32">
          {/* Outer glow */}
          <div className="absolute inset-[-8px] rounded-full bg-amber-500/10 blur-xl animate-pulse" />
          
          {/* Golden disc */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3d2b1f] via-[#2a1f18] to-[#1a1410] border-2 border-amber-500/30 shadow-[0_0_60px_rgba(251,191,36,0.15)] animate-spin-slow">
            {/* Golden grooves */}
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute inset-0 rounded-full border border-amber-500/10"
                style={{
                  margin: `${i * 3.5}%`,
                  borderWidth: i % 2 === 0 ? '0.5px' : '0.3px',
                }}
              />
            ))}
            
            {/* Inner disc */}
            <div className="absolute inset-[15%] rounded-full bg-gradient-to-br from-[#3d2b1f] to-[#2a1f18] border border-amber-500/20" />
            <div className="absolute inset-[25%] rounded-full bg-gradient-to-br from-[#2a1f18] to-[#1a1410] border border-amber-500/10" />
            
            {/* Label */}
            <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-amber-500/15 to-amber-600/10 border border-amber-400/30 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl text-amber-300/70">
                  ✦
                </div>
                <div className="text-[8px] font-serif text-amber-400/40 mt-1 tracking-[0.3em] uppercase">
                  Music Box
                </div>
              </div>
            </div>
            
            {/* Center hole */}
            <div className="absolute inset-[42%] rounded-full bg-gradient-to-br from-[#2a1f18] to-[#1a1410] border border-amber-500/10" />
            <div className="absolute inset-[44%] rounded-full bg-[#0a0a12] border border-amber-500/5" />
            <div className="absolute inset-[46%] rounded-full bg-amber-400/20 shadow-[0_0_20px_rgba(251,191,36,0.3)]" />
            <div className="absolute inset-[47.5%] rounded-full bg-amber-300/10" />
            
            {/* Light reflection */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
            
            {/* Spinning indicator lines */}
            <div className="absolute inset-0 rounded-full animate-spin-slow">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-amber-400/30" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-amber-400/30" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-amber-400/30" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-amber-400/30" />
            </div>
          </div>
          
          {/* Inner spinning ring */}
          <div className="absolute inset-[12%] rounded-full border border-amber-400/15 animate-spin-slow" style={{ animationDirection: 'reverse' }} />
          <div className="absolute inset-[18%] rounded-full border border-amber-400/10 animate-spin-slow" style={{ animationDuration: '3s' }} />
        </div>

        {/* Loading Text - Cursive Welcome */}
        <div className="flex flex-col items-center gap-3">
          <div className="animate-pulse text-2xl sm:text-3xl font-serif italic text-amber-200/80 tracking-wide drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">
            Welcome to Sarishma's Music Box
          </div>
          <div className="flex items-center justify-center gap-2 mt-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-amber-400/40 animate-pulse"
                style={{ animationDelay: i * 0.15 + 's' }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        @keyframes pulse-slow-delayed {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.15); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }
        
        @keyframes shooting-star {
          0% { 
            transform: translateX(0) translateY(0) scale(1);
            opacity: 0;
          }
          5% { opacity: 1; }
          20% { 
            transform: translateX(200px) translateY(80px) scale(0);
            opacity: 0;
          }
          100% { opacity: 0; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes float-gold {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.7; }
          50% { transform: translateY(-40px) translateX(-10px); opacity: 1; }
          75% { transform: translateY(-20px) translateX(5px); opacity: 0.5; }
        }
        
        .animate-pulse-slow { animation: pulse-slow 4s ease-in-out infinite; }
        .animate-pulse-slow-delayed { animation: pulse-slow-delayed 5s ease-in-out infinite; }
        .animate-twinkle { animation: twinkle 3s ease-in-out infinite; }
        .animate-shooting-star { animation: shooting-star 20s linear infinite; }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
        .animate-float-gold { animation: float-gold 6s ease-in-out infinite; }
      `}</style>
    </div>
  );
};