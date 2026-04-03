'use client';

import { getProductById, ALL_PRODUCTS } from '../../../lib/data';
import { ArrowLeft, Heart, Star, Share2, ShoppingBag, Truck, ShieldCheck, Plus, Minus } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { notFound } from 'next/navigation';
import { useState, use } from 'react';
import ProductCard from '../../../components/ProductCard';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return notFound();
  }

  const related = ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '120px' }}>
      {/* Header */}
      <div style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '600px', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50, background: 'linear-gradient(to bottom, rgba(11,9,15,0.8), transparent)' }}>
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <ArrowLeft size={20} />
          </div>
        </button>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Share2 size={18} />
          </div>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={18} />
          </div>
        </div>
      </div>

      {/* Product Image */}
      <div style={{ width: '100%', height: '400px', position: 'relative', background: 'var(--bg-surface)' }}>
        <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {product.discount > 0 && (
          <span style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'var(--color-purple)', color: 'white', fontSize: '0.8rem', fontWeight: 'bold', padding: '6px 12px', borderRadius: '10px' }}>
            {product.discount}% OFF
          </span>
        )}
      </div>

      {/* Details Section */}
      <div style={{ padding: '24px 20px' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-saffron)', fontWeight: 600, marginBottom: '8px' }}>{product.brand}</p>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="font-heading" style={{ fontSize: '1.5rem', lineHeight: 1.3, marginBottom: '12px' }}>
          {product.name}
        </motion.h1>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(255,153,51,0.1)', padding: '4px 8px', borderRadius: '8px' }}>
            <Star size={14} fill="var(--color-gold)" color="var(--color-gold)" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-saffron)' }}>{product.rating}</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{product.reviews} Reviews</span>
          {product.stock < 20 && <span style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 600 }}>Only {product.stock} left</span>}
        </div>

        {/* Pricing */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
            <span className="font-heading" style={{ fontSize: '2rem', color: 'var(--color-saffron)' }}>₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <span style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', textDecoration: 'line-through', marginBottom: '6px' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
          </div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Inclusive of all taxes</p>
        </div>

        {/* Quantity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <span style={{ fontSize: '1rem', fontWeight: 600 }}>Quantity:</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '14px' }}>
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}><Minus size={18} /></button>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', minWidth: '24px', textAlign: 'center' }}>{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}><Plus size={18} /></button>
          </div>
        </div>

        {/* Features */}
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px', scrollbarWidth: 'none', marginBottom: '24px' }}>
          <div className="glass-panel" style={{ minWidth: '120px', padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <Truck size={24} color="var(--color-saffron)" />
            <span style={{ fontSize: '0.75rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Free Delivery</span>
          </div>
          <div className="glass-panel" style={{ minWidth: '120px', padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={24} color="var(--color-saffron)" />
            <span style={{ fontSize: '0.75rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Warranty</span>
          </div>
          <div className="glass-panel" style={{ minWidth: '120px', padding: '16px', borderRadius: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={24} color="var(--color-saffron)" />
            <span style={{ fontSize: '0.75rem', textAlign: 'center', color: 'var(--text-secondary)' }}>7 Days Return</span>
          </div>
        </div>

        <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.05)', marginBottom: '24px' }} />

        <div style={{ marginBottom: '24px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Description</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{product.description}</p>
        </div>

        <div style={{ marginBottom: '32px' }}>
          <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '12px' }}>Highlights</h3>
          <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {product.features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>You May Also Like</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Bar */}
      <div className="glass-panel" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '600px', padding: '16px 20px', display: 'flex', gap: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(21, 17, 32, 0.95)', paddingBottom: 'max(16px, env(safe-area-inset-bottom))', zIndex: 50 }}>
        <Link href="/cart" style={{ flex: 1 }}>
          <button style={{ width: '100%', padding: '16px', borderRadius: '16px', background: 'transparent', border: '1px solid var(--color-saffron)', color: 'var(--color-saffron)', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer' }}>
            Add to Cart
          </button>
        </Link>
        <Link href="/checkout" style={{ flex: 1 }}>
          <button style={{ width: '100%', padding: '16px', borderRadius: '16px', background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))', border: 'none', color: 'white', fontSize: '1rem', fontWeight: 'bold', boxShadow: '0 10px 20px rgba(255, 153, 51, 0.3)', cursor: 'pointer' }}>
            Buy Now
          </button>
        </Link>
      </div>
    </div>
  );
}
