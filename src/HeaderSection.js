import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';

function HeaderSection({ bgImageUrl }) {
    const netflixGradient = 'linear-gradient(7deg, rgba(0, 0, 0, 0.85) 10%, rgba(0, 0, 0, 0.8465) 17.25%, rgba(0, 0, 0, 0.8361) 24.5%, rgba(0, 0, 0, 0.8187) 31.75%, rgba(0, 0, 0, 0.7944) 39%, rgba(0, 0, 0, 0.7632) 46.25%, rgba(0, 0, 0, 0.725) 53.5%, rgba(0, 0, 0, 0.6868) 60.75%, rgba(0, 0, 0, 0.6556) 68%, rgba(0, 0, 0, 0.6312) 75.25%, rgba(0, 0, 0, 0.6139) 82.5%, rgba(0, 0, 0, 0.6035) 89.75%, rgba(0, 0, 0, 0.6) 97%)';
  return (
    <div 
      className="position-relative text-white"
      style={{
        // 1. Background image passed via props or direct link
        backgroundImage: `${netflixGradient}, url("${bgImageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '80vh',
        minWidth: '1280px'
      }}
    >
      {/* 2. Dark Overlay & Spotlight Gradient */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          /* Deep black vignette at top & bottom, semi-transparent dark tint in middle */
        //   background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.85) 75%, rgba(0,0,0,0.95) 100%), linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%, rgba(0,0,0,0.9) 100%)',
          zIndex: 1
        }}
      />

      {/* 3. Foreground Content (Navbar + Hero) */}
      <div className="position-relative" style={{ zIndex: 2 }}>
        <Navbar />
        <Hero />
      </div>
    </div>
  );
}

export default HeaderSection;