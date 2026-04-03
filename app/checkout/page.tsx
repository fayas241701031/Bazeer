'use client';

import { ArrowLeft, MapPin, CreditCard, Banknote, History, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutPage() {
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success
  const [paymentMethod, setPaymentMethod] = useState('upi');

  if (step === 3) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(46, 204, 113, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', margin: '0 auto' }}>
            <CheckCircle2 size={48} color="var(--success)" />
          </div>
        </motion.div>
        
        <h1 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Order Placed!</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>Your premium items correspond to order #BZ-847291 will be delivered securely to you.</p>
        
        <Link href="/" style={{ width: '100%' }}>
          <button style={{ 
            width: '100%', padding: '16px', borderRadius: '16px', 
            background: 'var(--color-saffron)', border: 'none', color: 'black', 
            fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' 
          }}>
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 140px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <button onClick={() => step === 2 ? setStep(1) : window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <ArrowLeft size={20} />
          </div>
        </button>
        <h1 className="font-heading" style={{ fontSize: '1.5rem' }}>Checkout</h1>
      </div>

      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '32px', gap: '16px' }}>
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '8px' }}>
          <div style={{ height: '4px', background: 'var(--color-saffron)', borderRadius: '2px' }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-saffron)' }}>1. Address</span>
        </div>
        <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '8px' }}>
          <div style={{ height: '4px', background: step === 2 ? 'var(--color-saffron)' : 'rgba(255,255,255,0.1)', borderRadius: '2px', transition: 'all 0.3s' }} />
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: step === 2 ? 'var(--color-saffron)' : 'var(--text-secondary)', transition: 'all 0.3s' }}>2. Payment</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <h2 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Delivery Address</h2>
            
            {/* Address Card */}
            <div className="glass-panel" style={{ borderRadius: '20px', padding: '20px', position: 'relative', border: '1px solid var(--color-saffron)' }}>
              <div style={{ position: 'absolute', top: '20px', right: '20px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--color-saffron)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'black' }} />
              </div>
              
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <MapPin size={24} color="var(--color-saffron)" style={{ marginTop: '2px' }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '4px' }}>Mohamad Fayas</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '8px' }}>
                    123 Premium Villa, 4th Cross Road<br/>
                    Indiranagar, Bangalore<br/>
                    Karnataka - 560038
                  </p>
                  <span style={{ fontSize: '0.85rem', color: 'var(--white)' }}>+91 98765 43210</span>
                </div>
              </div>
            </div>

            <button style={{ 
              width: '100%', padding: '16px', borderRadius: '16px', background: 'transparent', 
              border: '1px dashed rgba(255,255,255,0.2)', color: 'var(--text-secondary)', 
              marginTop: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px',
              cursor: 'pointer'
            }}>
              + Add New Address
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            <h2 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Payment Method</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* UPI */}
              <div 
                className="glass-panel" 
                onClick={() => setPaymentMethod('upi')}
                style={{ 
                  borderRadius: '20px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer',
                  border: paymentMethod === 'upi' ? '1px solid var(--color-saffron)' : '1px solid transparent'
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <History size={24} color={paymentMethod === 'upi' ? 'var(--color-saffron)' : 'var(--text-secondary)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>UPI (GPay / PhonePe)</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instant & Secure</p>
                </div>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: paymentMethod === 'upi' ? 'none' : '2px solid rgba(255,255,255,0.2)', background: paymentMethod === 'upi' ? 'var(--color-saffron)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {paymentMethod === 'upi' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'black' }} />}
                </div>
              </div>

              {/* Cards */}
              <div 
                className="glass-panel" 
                onClick={() => setPaymentMethod('card')}
                style={{ 
                  borderRadius: '20px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer',
                  border: paymentMethod === 'card' ? '1px solid var(--color-saffron)' : '1px solid transparent'
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CreditCard size={24} color={paymentMethod === 'card' ? 'var(--color-saffron)' : 'var(--text-secondary)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Credit / Debit Card</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Visa, Mastercard, RuPay</p>
                </div>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: paymentMethod === 'card' ? 'none' : '2px solid rgba(255,255,255,0.2)', background: paymentMethod === 'card' ? 'var(--color-saffron)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {paymentMethod === 'card' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'black' }} />}
                </div>
              </div>

              {/* COD */}
              <div 
                className="glass-panel" 
                onClick={() => setPaymentMethod('cod')}
                style={{ 
                  borderRadius: '20px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer',
                  border: paymentMethod === 'cod' ? '1px solid var(--color-saffron)' : '1px solid transparent'
                }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Banknote size={24} color={paymentMethod === 'cod' ? 'var(--color-saffron)' : 'var(--text-secondary)'} />
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Cash on Delivery</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pay when you receive</p>
                </div>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: paymentMethod === 'cod' ? 'none' : '2px solid rgba(255,255,255,0.2)', background: paymentMethod === 'cod' ? 'var(--color-saffron)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {paymentMethod === 'cod' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'black' }} />}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action */}
      <div 
        className="glass-panel"
        style={{ 
          position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', 
          width: '100%', maxWidth: '600px', 
          padding: '20px', 
          borderTop: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(21, 17, 32, 0.95)',
          paddingBottom: 'max(20px, env(safe-area-inset-bottom))',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          zIndex: 50
        }}
      >
        <div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Total Amount</p>
          <span className="font-heading" style={{ fontSize: '1.4rem', color: 'var(--color-saffron)' }}>₹17,498</span>
        </div>
        <button 
          onClick={() => {
            if (step === 1) setStep(2);
            else {
              // Trigger payment loading/success
              setStep(3);
            }
          }}
          style={{ 
            padding: '16px 32px', 
            borderRadius: '16px', 
            background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))',
            border: 'none',
            color: 'white',
            fontSize: '1rem',
            fontWeight: 'bold',
            boxShadow: '0 10px 20px rgba(255, 153, 51, 0.3)',
            cursor: 'pointer'
          }}
        >
          {step === 1 ? 'Proceed to Pay' : 'Pay Now'}
        </button>
      </div>
    </div>
  );
}
