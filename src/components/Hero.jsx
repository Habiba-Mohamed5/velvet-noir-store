import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

const Hero = () => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax effects
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 150]); // Moves down 150px as user scrolls
  
  return (
    <section 
      ref={containerRef} 
      style={{ 
        height: '150vh', // Reduced height slightly to avoid empty gaps
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'transparent',
        overflow: 'hidden'
      }}
    >
      <motion.div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          scale,
          opacity,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transformOrigin: 'center 40%',
          willChange: 'transform, opacity'
        }}
      >
        {/* Glow behind video */}
        <div style={{
          position: 'absolute',
          inset: '10%',
          background: 'rgba(212, 175, 55, 0.15)',
          filter: 'blur(100px)',
          borderRadius: '50%',
          zIndex: 0
        }} />

        {/* Video Container - Made larger to fill the space */}
        <motion.div style={{
          width: '100vw',
          height: '100vh',
          borderRadius: '0px',
          overflow: 'hidden',
          position: 'relative',
          zIndex: 1,
          y: videoY // Apply vertical parallax here
        }}>
          <video
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          >
            <source src="/A_cinematic_hyper_realistic_.mp4" type="video/mp4" />
          </video>
          
          {/* Overlay to darken video slightly for text readability */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.2) 100%)',
            pointerEvents: 'none'
          }} />
        </motion.div>

        {/* Oversized Masking Typography */}
        <motion.div 
          style={{
            position: 'absolute',
            zIndex: 2,
            y: textY,
            textAlign: 'center',
            width: '100%'
          }}
        >
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(4rem, 12vw, 15rem)',
              fontWeight: 200,
              letterSpacing: '-0.04em',
              lineHeight: 0.85,
              margin: 0,
              color: '#fff',
              textTransform: 'uppercase',
              // Mix blend mode trick for masking
              mixBlendMode: 'overlay',
              opacity: 0.9,
            }}
          >
            Velvet
          </motion.h1>
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(4rem, 12vw, 15rem)',
              fontWeight: 200,
              letterSpacing: '-0.04em',
              lineHeight: 0.85,
              margin: 0,
              color: '#D4AF37',
              textTransform: 'uppercase',
              mixBlendMode: 'plus-lighter'
            }}
          >
            Noir
          </motion.h1>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
