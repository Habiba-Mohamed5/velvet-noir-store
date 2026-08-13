import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2 } from 'lucide-react';

const CheckoutModal = ({ isOpen, onClose, items, total, onClearCart }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: ''
  });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: formData,
          items,
          total
        })
      });

      if (!response.ok) {
        throw new Error('Server error');
      }

      setStatus('success');
      onClearCart();
      
      // Auto close after success
      setTimeout(() => {
        onClose();
        setStatus('idle');
        setFormData({ name: '', phone: '', email: '', address: '', notes: '' });
      }, 3000);

    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMsg('Failed to send order. Is the backend server running?');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '1rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid var(--glass-border)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '1rem',
    marginBottom: '1rem',
    fontFamily: 'inherit',
    outline: 'none'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(5, 5, 5, 0.8)',
            backdropFilter: 'blur(10px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 50, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            className="glass-panel"
            style={{
              width: '100%',
              maxWidth: '600px',
              background: 'var(--bg-color)',
              borderRadius: '24px',
              padding: '2.5rem',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <button
              onClick={onClose}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', cursor: 'pointer', background: 'none', border: 'none', color: 'var(--text-secondary)' }}
            >
              <X size={24} />
            </button>

            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <CheckCircle size={64} color="var(--accent-gold)" style={{ margin: '0 auto 1.5rem' }} />
                <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '1rem' }}>Order Placed!</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Your order details have been sent to Velvet Noir.</p>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '0.5rem' }}>Secure Checkout</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Total Amount: <strong style={{ color: 'var(--accent-gold)' }}>{total} EGP</strong></p>

                <form onSubmit={handleSubmit}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <input style={inputStyle} type="text" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
                    <input style={inputStyle} type="tel" name="phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} />
                  </div>
                  <input style={inputStyle} type="email" name="email" placeholder="Email Address (for receipt)" required value={formData.email} onChange={handleChange} />
                  <input style={inputStyle} type="text" name="address" placeholder="Delivery Address" required value={formData.address} onChange={handleChange} />
                  <textarea style={{ ...inputStyle, minHeight: '100px', resize: 'none' }} name="notes" placeholder="Special requests or delivery notes (optional)" value={formData.notes} onChange={handleChange} />

                  {status === 'error' && <p style={{ color: '#ff4d4f', marginBottom: '1rem', fontSize: '0.9rem' }}>{errorMsg}</p>}

                  <button
                    disabled={status === 'loading'}
                    style={{
                      width: '100%',
                      padding: '1.2rem',
                      background: 'var(--accent-gold)',
                      color: '#000',
                      border: 'none',
                      borderRadius: '12px',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '0.5rem',
                      opacity: status === 'loading' ? 0.7 : 1
                    }}
                  >
                    {status === 'loading' ? <Loader2 className="animate-spin" /> : 'Confirm Order & Pay on Delivery'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
