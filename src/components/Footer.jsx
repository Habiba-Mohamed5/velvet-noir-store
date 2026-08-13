import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      background: 'transparent',
      padding: '4rem 2rem 2rem 2rem',
      position: 'relative',
      zIndex: 2,
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1rem'
    }}>
      <h2 style={{
        fontSize: '2rem',
        fontWeight: 300,
        color: '#fff',
        margin: 0,
        letterSpacing: '0.05em'
      }}>
        Velvet <span className="text-gradient">Noir</span>
      </h2>
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        fontWeight: 300,
        margin: 0,
        textAlign: 'center'
      }}>
        Premium Specialty Coffee.
      </p>
      
      <div style={{
        marginTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.8rem',
        color: 'rgba(255, 255, 255, 0.3)'
      }}>
        <span>&copy; {new Date().getFullYear()} Velvet Noir. All rights reserved.</span>
        <span>
          Designed & Developed by <span style={{ color: 'var(--accent-gold)' }}>Habiba</span>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
