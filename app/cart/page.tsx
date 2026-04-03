'use client';

import { ALL_PRODUCTS } from '../../lib/data';
import { ArrowLeft, Trash2, Plus, Minus, ChevronRight, Tag } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import BottomNav from '../../components/BottomNav';
import AuthModal from '../../components/AuthModal';

export default function CartPage() {
  const [showAuth, setShowAuth] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartItems, setCartItems] = useState([
    { product: ALL_PRODUCTS[0], quantity: 1 },
    { product: ALL_PRODUCTS[3], quantity: 1 }
  ]);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
  };

  const totalOriginal = cartItems.reduce((a, i) => a + i.product.originalPrice * i.quantity, 0);
  const totalPrice = cartItems.reduce((a, i) => a + i.product.price * i.quantity, 0);
  const totalDiscount = totalOriginal - totalPrice;

  return (
    <>
      <div style={{ minHeight: '100vh', padding: '24px 20px 140px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <Link href="/"><div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowLeft size={20} /></div></Link>
          <h1 className="font-heading" style={{ fontSize: '1.5rem', flex: 1 }}>My Cart</h1>
          {cartItems.length > 0 && <span style={{ fontSize: '0.9rem', color: 'var(--color-saffron)', fontWeight: 600 }}>{cartItems.length} items</span>}
        </div>

        {cartItems.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '50vh', opacity: 0.5 }}>
            <Trash2 size={64} style={{ marginBottom: '16px' }} />
            <h2 className="font-heading">Your cart is empty</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Looks like you haven't added anything yet.</p>
            <Link href="/"><button style={{ marginTop: '24px', padding: '12px 32px', borderRadius: '12px', background: 'var(--color-saffron)', border: 'none', color: 'black', fontWeight: 'bold', cursor: 'pointer' }}>Shop Now</button></Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div key={item.product.id} exit={{ opacity: 0, x: -50 }} className="glass-panel" style={{ borderRadius: '20px', padding: '16px', display: 'flex', gap: '16px', position: 'relative' }}>
                    <button onClick={() => removeItem(item.product.id)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Trash2 size={18} /></button>
                    <Link href={`/products/${item.product.id}`}>
                      <div style={{ width: '80px', height: '80px', borderRadius: '12px', overflow: 'hidden', background: 'rgba(255,255,255,0.05)', flexShrink: 0 }}>
                        <img src={item.product.images[0]} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                    </Link>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, paddingRight: '24px' }}>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.product.name}</h4>
                      <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{item.product.brand}</p>
                      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: '8px' }}>
                        <span className="font-heading" style={{ fontSize: '1.1rem', color: 'var(--color-saffron)' }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '12px' }}>
                          <button onClick={() => updateQuantity(item.product.id, -1)} style={{ background: 'none', border: 'none', color: 'white', display: 'flex', cursor: 'pointer' }}><Minus size={14} /></button>
                          <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, 1)} style={{ background: 'none', border: 'none', color: 'white', display: 'flex', cursor: 'pointer' }}><Plus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Coupon */}
            <div className="glass-panel" style={{ borderRadius: '20px', padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <Tag size={20} color="var(--color-saffron)" />
              <input type="text" placeholder="Apply Promo Code" style={{ flex: 1, background: 'transparent', border: 'none', color: 'white', outline: 'none', fontSize: '0.95rem', fontFamily: 'var(--font-jakarta)' }} />
              <button style={{ background: 'var(--color-saffron)', border: 'none', color: 'black', fontWeight: 'bold', padding: '8px 16px', borderRadius: '12px', cursor: 'pointer' }}>Apply</button>
            </div>

            {/* Summary */}
            <div className="glass-panel" style={{ borderRadius: '24px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '8px' }}>Order Summary</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}><span>Subtotal</span><span>₹{totalOriginal.toLocaleString('en-IN')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}><span>Discount</span><span>-₹{totalDiscount.toLocaleString('en-IN')}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}><span>Delivery</span><span style={{ color: 'white' }}>Free</span></div>
              <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.1)', margin: '8px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Total</span>
                <span className="font-heading" style={{ fontSize: '1.5rem', color: 'var(--color-saffron)' }}>₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="glass-panel" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '600px', padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'var(--bg-main)', paddingBottom: 'max(16px, env(safe-area-inset-bottom))', zIndex: 50 }}>
          <button onClick={() => { if (!isLoggedIn) setShowAuth(true); else window.location.href = '/checkout'; }}
            style={{ width: '100%', padding: '16px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))', border: 'none', color: 'white', fontSize: '1.1rem', fontWeight: 'bold', boxShadow: '0 10px 20px rgba(255,153,51,0.3)', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            Proceed to Checkout <ChevronRight size={20} />
          </button>
        </div>
      )}

      {cartItems.length === 0 && <BottomNav />}
      <AuthModal isOpen={showAuth} onClose={() => { setShowAuth(false); setIsLoggedIn(true); }} />
    </>
  );
}
