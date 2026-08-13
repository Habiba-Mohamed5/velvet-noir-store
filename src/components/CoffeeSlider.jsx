import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue } from 'framer-motion';

const origins = [
  {
    id: 1,
    name: "Yirgacheffe, Ethiopia",
    notes: "Floral, Bergamot, Honeysuckle",
    image: "/origin_ethiopia.jpg"
  },
  {
    id: 2,
    name: "Antioquia, Colombia",
    notes: "Dark Chocolate, Caramel, Orange",
    image: "/origin_colombia.jpg"
  },
  {
    id: 3,
    name: "Sumatra, Indonesia",
    notes: "Earthy, Cedar, Dark Cocoa",
    image: "/origin_indonesia.jpg"
  },
  {
    id: 4,
    name: "Tarrazú, Costa Rica",
    notes: "Honey, Citrus, Milk Chocolate",
    image: "/origin_costarica.jpg"
  }
];

const CoffeeSlider = () => {
  const [carouselWidth, setCarouselWidth] = useState(0);
  const carouselRef = useRef(null);
  const x = useMotionValue(0);

  useEffect(() => {
    if (carouselRef.current) {
      setCarouselWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section style={{
      padding: '8rem 0',
      background: 'transparent',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 2
    }}>
      <div style={{ paddingLeft: '10vw', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 200, color: '#fff' }}>
          Explore Our <span className="text-gradient">Origins</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '1rem' }}>
          Drag to explore single-origin master roasts.
        </p>
      </div>

      <motion.div 
        ref={carouselRef} 
        className="magnetic" // Magnetic helps cursor interaction
        style={{ cursor: 'grab', overflow: 'hidden' }}
        whileTap={{ cursor: 'grabbing' }}
      >
        <motion.div
          drag="x"
          dragConstraints={{ right: 0, left: -carouselWidth }}
          style={{ x, display: 'flex', gap: '2rem', paddingLeft: '10vw', paddingRight: '10vw' }}
        >
          {origins.map((origin) => (
            <motion.div
              key={origin.id}
              style={{
                minWidth: '400px',
                height: '550px',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              }}
              whileHover={{
                scale: 0.98,
                rotateY: 5,
                rotateX: 5,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
            >
              {/* Background Image */}
              <motion.div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${origin.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: `brightness(0.6) contrast(1.2)`,
                  scale: 1.1
                }}
                whileHover={{ scale: 1.15 }}
                transition={{ duration: 0.8 }}
              />
              
              {/* Content Overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, transparent 60%)',
                padding: '3rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                pointerEvents: 'none'
              }}>
                <h3 style={{ fontSize: '2rem', fontWeight: 300, color: '#fff', marginBottom: '0.5rem' }}>
                  {origin.name}
                </h3>
                <p style={{ color: 'var(--accent-gold)', fontSize: '1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {origin.notes}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CoffeeSlider;
