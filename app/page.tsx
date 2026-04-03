'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Bell } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, getTrendingProducts, ALL_PRODUCTS } from '../lib/data';
import Link from 'next/link';

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const trending = getTrendingProducts();
  const deals = ALL_PRODUCTS.filter(p => p.discount >= 40).slice(0, 4);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div key="splash" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 0.6 }} style={{ position: 'fixed', inset: 0, background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, flexDirection: 'column', gap: '20px' }}>
            <motion.div initial={{ scale: 0.5, opacity: 0, rotate: -10 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 0.8, type: "spring", bounce: 0.5 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))', width: '80px', height: '80px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px', boxShadow: '0 10px 30px rgba(255,153,51,0.3)' }}>
                <ShoppingBag size={40} color="white" />
              </div>
              <h1 className="font-heading" style={{ fontSize: '4rem', margin: 0, lineHeight: 1.1 }}><span className="text-gradient-saffron">Bazaar</span></h1>
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ color: 'var(--text-secondary)', letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600 }}>Premium Shopping</motion.p>
            <motion.div style={{ position: 'absolute', bottom: '60px', width: '60px', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2.2 }} style={{ height: '100%', background: 'var(--color-saffron)', boxShadow: '0 0 10px var(--color-saffron)' }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: showSplash ? 0 : 1 }} transition={{ duration: 0.6 }} style={{ minHeight: '100vh', padding: '24px 20px 100px 20px', display: showSplash ? 'none' : 'block' }}>
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px', fontWeight: 600, letterSpacing: '1px' }}>DELIVERING TO</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span className="font-heading" style={{ fontSize: '1rem' }}>Bangalore, 560001</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-saffron)" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link href="/search"><div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Bell size={18} /></div></Link>
            <Link href="/profile"><div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden' }}><img src="https://ui-avatars.com/api/?name=User&background=FF9933&color=fff" alt="P" style={{ width: '100%', height: '100%' }} /></div></Link>
          </div>
        </header>

        {/* Search */}
        <Link href="/search">
          <div style={{ position: 'relative', marginBottom: '32px' }}>
            <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}><Search size={20} color="var(--text-secondary)" /></div>
            <div className="glass-panel" style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Search for premium products...</div>
          </div>
        </Link>

        {/* Banner */}
        <div style={{ position: 'relative', height: '180px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, var(--color-purple-light), var(--color-purple))', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px' }}>
            <span style={{ background: 'rgba(0,0,0,0.3)', padding: '4px 10px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 700, width: 'fit-content', marginBottom: '8px' }}>MEGA SALE</span>
            <h2 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '8px', lineHeight: 1.2 }}>Up to 60%<br/>OFF Today</h2>
            <p style={{ fontSize: '0.8rem', opacity: 0.9 }}>On Fashion, Electronics & More</p>
          </div>
          <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '150px', height: '150px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', filter: 'blur(10px)' }} />
        </div>

        {/* Categories */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 className="font-heading" style={{ fontSize: '1.2rem' }}>Categories</h3>
            <Link href="/categories"><span style={{ fontSize: '0.8rem', color: 'var(--color-saffron)', fontWeight: 600 }}>See All</span></Link>
          </div>
          <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px', scrollbarWidth: 'none' }}>
            {CATEGORIES.map((cat) => (
              <Link href={`/categories/${cat.id}`} key={cat.id}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', minWidth: '70px' }}>
                  <div className="glass-panel" style={{ width: '64px', height: '64px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                    {cat.icon}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{cat.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>🔥 Trending Now</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {trending.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        {/* Deals */}
        <div style={{ marginBottom: '32px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>💰 Best Deals</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {deals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        {/* Recently Added */}
        <div>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>✨ Recently Added</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {ALL_PRODUCTS.slice(-4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </motion.div>

      {!showSplash && <BottomNav />}
    </>
  );
}
