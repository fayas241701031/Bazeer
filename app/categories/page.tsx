'use client';

import { CATEGORIES } from '../../lib/data';
import { Search } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CategoriesScreen() {
  return (
    <>
      <div style={{ minHeight: '100vh', padding: '24px 20px 100px 20px' }}>
        <h1 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '24px' }}>Explore</h1>

        {/* Search */}
        <Link href="/search">
          <div style={{ position: 'relative', marginBottom: '32px' }}>
            <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
              <Search size={20} color="var(--text-secondary)" />
            </div>
            <div className="glass-panel" style={{ width: '100%', padding: '16px 16px 16px 48px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Search categories...
            </div>
          </div>
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '16px' }}>
          {CATEGORIES.map((category, idx) => (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} key={category.id}>
              <Link href={`/categories/${category.id}`}>
                <div className="glass-panel" style={{ borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ width: '100%', height: '100px', overflow: 'hidden' }}>
                    <img src={category.image} alt={category.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div style={{ padding: '16px', textAlign: 'center' }}>
                    <span style={{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>{category.icon}</span>
                    <h3 className="font-heading" style={{ fontSize: '0.95rem', marginBottom: '4px' }}>{category.name}</h3>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{category.subcategories.length} sub-categories</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  );
}
