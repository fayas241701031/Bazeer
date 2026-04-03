'use client';

import { ALL_PRODUCTS } from '../../lib/data';
import ProductCard from '../../components/ProductCard';
import BottomNav from '../../components/BottomNav';
import { Heart, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const wishlistItems = ALL_PRODUCTS.filter(p => p.trending).slice(0, 6);

  return (
    <>
      <div style={{ minHeight: '100vh', padding: '24px 20px 100px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}><ArrowLeft size={20} /></div>
          </button>
          <Heart size={20} fill="var(--color-saffron)" color="var(--color-saffron)" />
          <h1 className="font-heading" style={{ fontSize: '1.5rem', flex: 1 }}>My Wishlist</h1>
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>{wishlistItems.length} items saved</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {wishlistItems.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
      <BottomNav />
    </>
  );
}
