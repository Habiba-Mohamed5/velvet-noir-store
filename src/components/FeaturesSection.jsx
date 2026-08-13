import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FeatureCard = ({ title, description, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="magnetic glass-panel"
      style={{
        padding: '3rem',
        borderRadius: '24px',
        background: 'rgba(20,20,20,0.4)',
        border: '1px solid rgba(255,255,255,0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'none'
      }}
      whileHover={{ y: -10, background: 'rgba(30,30,30,0.6)' }}
    >
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 50%)',
        opacity: 0,
        transition: 'opacity 0.3s ease'
      }} className="hover-glow" />
      
      <h3 style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--accent-gold)' }}>
        {title}
      </h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
        {description}
      </p>
    </motion.div>
  );
};

const FeaturesSection = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

  const features = [
    {
      title: "Ethical Sourcing",
      description: "We partner directly with farmers in Ethiopia and Colombia, ensuring sustainable practices and fair compensation for every harvest."
    },
    {
      title: "Precision Roasting",
      description: "Our roasting process uses state-of-the-art thermal dynamics to unlock the hidden flavor compounds in every single bean."
    },
    {
      title: "Aura Extraction",
      description: "Engineered for the perfect pull, our beans produce a crema so thick and velvety, it defies gravity itself."
    }
  ];

  return (
    <section 
      ref={containerRef}
      style={{
        minHeight: '100vh',
        padding: '10rem 2rem',
        position: 'relative',
        zIndex: 2,
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div style={{
        maxWidth: '1200px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        
        {/* Left: Sticky Header */}
        <div style={{ position: 'relative', height: '100%' }}>
          <motion.div style={{ position: 'sticky', top: '30vh', y: y1 }}>
            <h2 style={{ fontSize: '4rem', fontWeight: 200, lineHeight: 1.1, marginBottom: '2rem' }}>
              The Anatomy <br/> of <span className="text-gradient">Perfection</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '400px' }}>
              Every step of our process is meticulously calculated to deliver an experience that transcends ordinary coffee.
            </p>
          </motion.div>
        </div>

        {/* Right: Scrolling Cards */}
        <motion.div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', y: y2 }}>
          {features.map((feature, i) => (
            <FeatureCard key={i} index={i} {...feature} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturesSection;
