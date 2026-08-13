import React, { useMemo } from 'react';

const CoffeeDrops = () => {
  // Generate random properties for 30 drops
  const drops = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 15 + 5; // 5px to 20px
      const left = Math.random() * 100; // 0% to 100%
      const duration = Math.random() * 3 + 2; // 2s to 5s fall duration
      const delay = -Math.random() * 5; // Negative delay so they start already falling
      const opacity = Math.random() * 0.4 + 0.1; // 0.1 to 0.5 opacity (subtle)
      
      // Some drops are dark espresso, some are lighter caramel
      const isDark = Math.random() > 0.5;
      const color = isDark ? '#3e2011' : '#6b4226';

      return { id: i, size, left, duration, delay, opacity, color };
    });
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes coffeeFall {
            0% {
              transform: translateY(-10vh);
              opacity: 0;
            }
            10% {
              opacity: var(--drop-opacity);
            }
            80% {
              opacity: var(--drop-opacity);
            }
            95% {
              opacity: 0;
            }
            100% {
              transform: translateY(110vh);
              opacity: 0;
            }
          }
        `}
      </style>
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
        {drops.map(drop => (
          <div
            key={drop.id}
            style={{
              position: 'absolute',
              left: `${drop.left}%`,
              width: drop.size,
              height: drop.size * 1.5,
              background: drop.color,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%', // slightly teardrop/oval shape
              filter: 'blur(1px)',
              '--drop-opacity': drop.opacity,
              animation: `coffeeFall ${drop.duration}s linear infinite`,
              animationDelay: `${drop.delay}s`,
              willChange: 'transform, opacity' // Prevents jitter/twitching
            }}
          />
        ))}
      </div>
    </>
  );
};

export default CoffeeDrops;
