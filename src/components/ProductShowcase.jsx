import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';

const products = [
  { id: 'bag', name: "Velvet Noir", subtitle: "Signature Blend", desc: "Experience the pinnacle of specialty coffee. Ethically sourced, precision roasted, and engineered for the perfect extraction.", price: 850, image: "/velvet_noir_bag.jpg" },
  { id: 'espresso', name: "Double", subtitle: "Espresso", desc: "Rich crema, intense flavor. A perfectly balanced shot of pure energy.", price: 55, image: "/cup_espresso.jpg" },
  { id: 'cortado', name: "Classic", subtitle: "Cortado", desc: "Equal parts espresso and steamed milk. Silky, robust, and beautifully textured.", price: 65, image: "/cup_cortado.jpg" },
  { id: 'flatwhite', name: "Flat", subtitle: "White", desc: "Velvety microfoam over a double shot. Smooth, sweet, and comforting.", price: 80, image: "/cup_flatwhite.jpg" },
  { id: 'v60', name: "V60", subtitle: "Pour Over", desc: "Clean, complex, single-origin filter. Highlighting bright fruity and floral notes.", price: 95, image: "/cup_v60.jpg" }
];

const ProductShowcase = ({ onAddToCart }) => {
  const [activeProduct, setActiveProduct] = useState(products[0]);
  const [isAdding, setIsAdding] = useState(false);
  
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleAddClick = () => {
    setIsAdding(true);
    onAddToCart({ name: `${activeProduct.name} ${activeProduct.subtitle}`, price: activeProduct.price });
    setTimeout(() => setIsAdding(false), 1200);
  };

  const inactiveProducts = products.filter(p => p.id !== activeProduct.id);

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      padding: '8rem 2rem',
      background: 'transparent'
    }}>
      
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '4rem',
        maxWidth: '1200px',
        width: '100%',
        position: 'relative',
        zIndex: 2
      }}>
        
        {/* Left: Text Content with AnimatePresence */}
        <div style={{ flex: 1 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 style={{ fontSize: '3.5rem', fontWeight: 300, marginBottom: '1rem', color: '#fff', lineHeight: 1.1 }}>
                {activeProduct.name} <br/>
                <span className="text-gradient">{activeProduct.subtitle}</span>
              </h2>
              
              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '1.2rem',
                lineHeight: 1.6,
                marginBottom: '3rem',
                maxWidth: '400px'
              }}>
                {activeProduct.desc}
              </p>
              
              <button
                className="magnetic"
                onClick={handleAddClick}
                style={{
                  padding: '1.2rem 3rem',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  background: 'var(--accent-gold)',
                  color: '#000',
                  borderRadius: '50px',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'none',
                  border: 'none'
                }}
              >
                <motion.div
                  initial={false}
                  animate={{ y: isAdding ? "-100%" : "0%", opacity: isAdding ? 0 : 1 }}
                  transition={{ duration: 0.4 }}
                >
                  Add to Cart - {activeProduct.price} EGP
                </motion.div>
                
                <motion.div
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: isAdding ? "0%" : "100%", opacity: isAdding ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: '#fff'
                  }}
                >
                  Adding...
                </motion.div>
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Right: Interactive Animated Gallery */}
        <div style={{ flex: 1.5, display: 'flex', alignItems: 'center', gap: '2rem' }}>
          
          {/* Main Large Image (3D Tilt) */}
          <div 
            style={{ flex: 1, perspective: 1000 }}
            className="magnetic"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                width: '100%',
                aspectRatio: '4/5',
                position: 'relative'
              }}
            >
              <motion.div
                layoutId={`product-image-${activeProduct.id}`}
                transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: `url(${activeProduct.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '24px',
                  boxShadow: '0 30px 60px rgba(0,0,0,0.6), 0 0 40px rgba(210,166,121,0.1)',
                  border: '1px solid var(--glass-border)'
                }}
              />
              {isAdding && (
                <motion.div
                  initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  animate={{ opacity: [1, 1, 0], scale: [1, 0.5, 0.1], x: 300, y: -500 }}
                  transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1] }}
                  style={{
                    position: 'absolute', top: '20%', left: '20%', width: 100, height: 100,
                    borderRadius: '50%', background: 'var(--accent-gold)', filter: 'blur(10px)', zIndex: 99
                  }}
                />
              )}
            </motion.div>
          </div>

          {/* Sidebar Thumbnails */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100px' }}>
            {inactiveProducts.map((prod) => (
              <motion.div
                key={prod.id}
                layoutId={`product-image-${prod.id}`}
                onClick={() => setActiveProduct(prod)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="magnetic"
                transition={{ type: 'spring', damping: 25, stiffness: 120 }}
                style={{
                  width: '100px',
                  height: '100px',
                  backgroundImage: `url(${prod.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '16px',
                  cursor: 'none',
                  border: '1px solid var(--glass-border)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.3)'
                }}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductShowcase;
