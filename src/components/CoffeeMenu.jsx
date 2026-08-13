import React, { useState, useRef, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

const menuItems = [
  { id: 1, name: "Double Espresso", desc: "Rich crema, intense flavor", price: 55, image: "/cup_espresso.jpg" },
  { id: 2, name: "Cortado", desc: "Equal parts espresso and steamed milk", price: 65, image: "/cup_cortado.jpg" },
  { id: 3, name: "Flat White", desc: "Velvety microfoam over a double shot", price: 80, image: "/cup_flatwhite.jpg" },
  { id: 4, name: "V60 Pour Over", desc: "Clean, complex, single-origin filter", price: 95, image: "/cup_v60.jpg" }
];

const CoffeeMenu = ({ onAddToCart }) => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const containerRef = useRef(null);
  
  // Spring physics for smooth image trailing
  const mouseX = useSpring(0, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <section 
      style={{
        padding: '10rem 10vw',
        background: 'transparent',
        position: 'relative',
        zIndex: 2,
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}
    >
      <h2 style={{ fontSize: '3rem', fontWeight: 200, color: '#fff', marginBottom: '4rem', textAlign: 'center' }}>
        The <span className="text-gradient">Menu</span>
      </h2>

      <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredItem(item.id)}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => onAddToCart && onAddToCart(item)}
            className="magnetic" // Makes the cursor snap slightly
            style={{
              padding: '2.5rem 0',
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'none', // using custom cursor
              color: hoveredItem === item.id ? 'var(--accent-gold)' : '#fff',
              transition: 'color 0.4s ease'
            }}
          >
            <div>
              <h3 style={{ fontSize: '2.5rem', fontWeight: 300, margin: 0, transition: 'transform 0.4s ease', transform: hoveredItem === item.id ? 'translateX(20px)' : 'translateX(0)' }}>
                {item.name}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '0.5rem', transition: 'transform 0.4s ease', transform: hoveredItem === item.id ? 'translateX(20px)' : 'translateX(0)' }}>
                {item.desc}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 300, color: 'var(--text-secondary)' }}>
                {item.price} EGP
              </span>
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: hoveredItem === item.id ? 1 : 0, x: hoveredItem === item.id ? 0 : -10 }}
                style={{
                  fontSize: '1.2rem',
                  color: 'var(--accent-gold)',
                  display: 'inline-block',
                  border: '1px solid var(--accent-gold)',
                  borderRadius: '50%',
                  width: '30px',
                  height: '30px',
                  textAlign: 'center',
                  lineHeight: '28px'
                }}
              >
                +
              </motion.span>
            </div>
          </div>
        ))}

        {/* Floating Image that follows cursor */}
        <motion.div
          style={{
            position: 'fixed', // Changed from absolute to fixed
            top: 0, left: 0,
            x: mouseX,
            y: mouseY,
            pointerEvents: 'none',
            zIndex: 9999, // extremely high z-index
            width: '300px',
            height: '400px',
            marginLeft: '-150px', // center the image on cursor horizontally
            marginTop: '-200px'  // center the image on cursor vertically
          }}
        >
          {menuItems.map((item) => (
            <motion.img
              key={item.id}
              src={item.image}
              alt={item.name}
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ 
                opacity: hoveredItem === item.id ? 1 : 0,
                scale: hoveredItem === item.id ? 1 : 0.8,
                rotate: hoveredItem === item.id ? 0 : -10
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '16px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.1)',
                display: hoveredItem === item.id || hoveredItem === null ? 'block' : 'none'
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CoffeeMenu;
