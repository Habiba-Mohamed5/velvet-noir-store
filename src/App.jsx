import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import FloatingElements from './components/FloatingElements';
import CoffeeMenu from './components/CoffeeMenu';
import ProductShowcase from './components/ProductShowcase';
import FeaturesSection from './components/FeaturesSection';
import CoffeeSlider from './components/CoffeeSlider';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import CoffeeDrops from './components/CoffeeDrops';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      direction: 'vertical',
      gestureDirection: 'vertical',
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const [cartOpen, setCartOpen] = React.useState(false);
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [cartItems, setCartItems] = React.useState([]);

  const handleAddToCart = (item) => {
    // Add default values if called without arguments (for backward compatibility or fallback)
    const orderItem = item || { name: "Velvet Noir Signature Blend", price: 850 };
    setTimeout(() => {
      setCartItems(prev => [...prev, { id: Date.now(), ...orderItem }]);
      setCartOpen(true);
    }, 800); // reduced timeout slightly for better UX
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <Cursor />
      <CoffeeDrops />
      
      <main style={{ position: 'relative', zIndex: 1 }}>
        <FloatingElements />
        <Hero />
        <CoffeeMenu onAddToCart={handleAddToCart} />
        <FeaturesSection />
        <CoffeeSlider />
        <ProductShowcase onAddToCart={handleAddToCart} />
        <Footer />
      </main>

      <AnimatePresence>
        {cartOpen && (
          <CartDrawer 
            items={cartItems} 
            onClose={() => setCartOpen(false)} 
            onCheckout={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
          />
        )}
      </AnimatePresence>

      <CheckoutModal 
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cartItems}
        total={cartTotal}
        onClearCart={() => setCartItems([])}
      />
    </>
  );
}

export default App;
