import React from 'react';

function CurveDivider() {
  return (
    <div 
      className="position-relative overflow-hidden w-100" 
      style={{ 
        height: '80px', 
        marginTop: '-40px', 
        zIndex: 10 
      }}
    >
      <svg 
        viewBox="0 0 1440 120" 
        className="w-100 h-100 position-absolute bottom-0" 
        preserveAspectRatio="none"
      >
        {/* Glow Line across the arch top */}
        <path 
          fill="none" 
          stroke="url(#gradient)" 
          strokeWidth="5" 
          d="M0,120 Q720,0 1440,120" 
        />

        {/* Solid Black fill below the upward dome */}
        <path 
          fill="radial-gradient(60% 60% at 50% 0%, #151b3b 0%, #000000 80%)" 
          d="M0,120 Q720,0 1440,120 L1440,120 L0,120 Z" 
        />

        {/* Red / Pink Gradient matching Netflix glow */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e50914" />
            <stop offset="50%" stopColor="#ff007f" />
            <stop offset="100%" stopColor="#e50914" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export default CurveDivider;