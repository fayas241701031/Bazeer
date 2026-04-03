'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Mail, ArrowRight } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
          />

          {/* Modal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 30 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="glass-panel"
            style={{ position: 'relative', width: '100%', maxWidth: '400px', borderRadius: '32px', padding: '32px 24px', overflow: 'hidden' }}
          >
            {/* Decoration */}
             <div style={{
               position: 'absolute', right: '-40px', top: '-40px',
               width: '150px', height: '150px',
               background: 'linear-gradient(135deg, var(--color-saffron), transparent)',
               borderRadius: '50%', filter: 'blur(40px)', opacity: 0.3
             }}></div>

            <button onClick={onClose} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
               <X size={24} />
            </button>

            {step === 'phone' ? (
              <>
                <h2 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Log In to <span className="text-gradient-saffron">Bazaar</span></h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>Enter your details to access premium shopping.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
                       <Smartphone size={18} color="var(--text-secondary)" />
                    </div>
                    <span style={{ position: 'absolute', left: '44px', top: '50%', transform: 'translateY(-50%)', fontWeight: 600 }}>+91</span>
                    <input 
                      type="tel" placeholder="Mobile Number" 
                      style={{ width: '100%', padding: '16px 16px 16px 84px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '1rem', outline: 'none' }}
                    />
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
                     <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>OR</span>
                     <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }} />
                  </div>

                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
                       <Mail size={18} color="var(--text-secondary)" />
                    </div>
                    <input 
                      type="email" placeholder="Continue with Email" 
                      style={{ width: '100%', padding: '16px 16px 16px 44px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '1rem', outline: 'none' }}
                    />
                  </div>
                </div>

                <button 
                  onClick={() => setStep('otp')}
                  style={{ width: '100%', padding: '16px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))', border: 'none', color: 'white', fontSize: '1rem', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                >
                  Send OTP <ArrowRight size={18} />
                </button>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Verify OTP</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>We've sent a code to your number.</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px' }}>
                  {[1,2,3,4].map((i) => (
                    <input key={i} type="text" maxLength={1} style={{ width: '56px', height: '64px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-saffron)', color: 'white', fontSize: '1.5rem', textAlign: 'center', fontWeight: 'bold', outline: 'none' }} />
                  ))}
                </div>

                <button 
                  onClick={onClose}
                  style={{ width: '100%', padding: '16px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))', border: 'none', color: 'white', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Verify & Login
                </button>
                <div style={{ textAlign: 'center', marginTop: '16px' }}>
                   <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }} onClick={() => setStep('phone')}>Ditch wait? Resend Code</span>
                </div>
              </motion.div>
            )}
            
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
