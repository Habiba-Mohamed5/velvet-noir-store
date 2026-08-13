import React, { useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const FloatingElements = () => {
  const { scrollY } = useScroll();
  const mouseX = useSpring(0, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize to -0.5 to 0.5
      mouseX.set((e.clientX / window.innerWidth) - 0.5);
      mouseY.set((e.clientY / window.innerHeight) - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Create an array of random positions and animation properties for beans
  const beans = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    x: Math.random() * 80 + 10, // 10vw to 90vw
    y: Math.random() * 100, // 0 to 100vh initially
    scale: Math.random() * 0.4 + 0.3,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * -20,
    rotation: Math.random() * 360,
    direction: Math.random() > 0.5 ? 1 : -1,
    sensitivity: Math.random() * 100 + 50 // How much they react to mouse
  }));

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden'
    }}>
      {beans.map((bean) => {
        // Subtle scroll parallax for each bean
        const scrollOffset = useTransform(scrollY, [0, 2000], [0, bean.direction * -300]);
        
        // Mouse tracking parallax
        const mouseOffsetX = useTransform(mouseX, [-0.5, 0.5], [bean.sensitivity * bean.direction, -bean.sensitivity * bean.direction]);
        const mouseOffsetY = useTransform(mouseY, [-0.5, 0.5], [bean.sensitivity, -bean.sensitivity]);

        return (
          <motion.div
            key={bean.id}
            style={{
              position: 'absolute',
              left: `${bean.x}vw`,
              top: `${bean.y}vh`,
              y: scrollOffset,
              x: mouseOffsetX,
              marginTop: mouseOffsetY,
              width: 150,
              height: 150,
              backgroundImage: 'url(/coffee_beans.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '50%', // Assuming the beans image has a dark background, this softens edges slightly
              mixBlendMode: 'screen', // Drops the dark background from the JPG
              opacity: 0.6,
              filter: 'blur(2px)' // slight depth of field
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [bean.rotation, bean.rotation + (45 * bean.direction), bean.rotation],
            }}
            transition={{
              duration: bean.duration,
              delay: bean.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        );
      })}
      
      {/* Subtle Smoke Overlay */}
      <motion.div
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
};

export default FloatingElements;
