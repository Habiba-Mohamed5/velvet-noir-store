import React from 'react';
import { motion } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ items, onClose, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 1000,
          cursor: 'none'
        }}
        className="magnetic" // Makes closing intuitive
      />
      
      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="glass-panel"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '100%',
          maxWidth: '450px',
          height: '100vh',
          zIndex: 1001,
          padding: '2rem',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(20, 15, 10, 0.8)' // Warmer glass
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 300, display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
            <ShoppingBag size={24} color="var(--accent-gold)" />
            Your Cart
          </h2>
          <button 
            onClick={onClose}
            className="magnetic"
            style={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              transition: 'all 0.3s'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {items.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '4rem' }}>
              Your cart is empty.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {items.map((item, index) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255,255,255,0.05)'
                  }}
                >
                  <div style={{
                    width: 60,
                    height: 80,
                    backgroundImage: 'url(/velvet_noir_bag.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    borderRadius: '8px'
                  }} />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 400, marginBottom: '0.25rem', color: '#fff' }}>{item.name}</h4>
                    <p style={{ color: 'var(--accent-gold)' }}>{item.price.toFixed(2)} EGP</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', color: '#fff' }}>
              <span>Subtotal</span>
              <span style={{ fontWeight: 600 }}>{total.toFixed(2)} EGP</span>
            </div>
            
            <button
              onClick={onCheckout}
              className="magnetic"
              style={{
                width: '100%',
                padding: '1.2rem',
                background: 'var(--accent-gold)',
                color: '#000',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default CartDrawer;
