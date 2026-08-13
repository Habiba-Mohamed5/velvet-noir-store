import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Cursor = () => {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0
  });
  
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.magnetic')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      height: 32,
      width: 32,
      backgroundColor: 'rgba(212, 175, 55, 0.4)', // Gold tint
      border: '1px solid rgba(212, 175, 55, 0.8)',
      mixBlendMode: 'screen',
      transition: {
        type: 'spring',
        mass: 0.1,
        stiffness: 800,
        damping: 35
      }
    },
    hover: {
      x: mousePosition.x - 40,
      y: mousePosition.y - 40,
      height: 80,
      width: 80,
      backgroundColor: 'rgba(212, 175, 55, 0.1)',
      border: '1px solid rgba(212, 175, 55, 0.3)',
      mixBlendMode: 'screen',
      transition: {
        type: 'spring',
        mass: 0.1,
        stiffness: 800,
        damping: 35
      }
    }
  };

  return (
    <motion.div
      variants={variants}
      animate={isHovering ? "hover" : "default"}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backdropFilter: isHovering ? 'blur(4px)' : 'none',
      }}
    >
      <motion.div 
        animate={{ scale: isHovering ? 0 : 1 }}
        style={{
          width: 4,
          height: 4,
          backgroundColor: '#fff',
          borderRadius: '50%'
        }}
      />
    </motion.div>
  );
};

export default Cursor;
