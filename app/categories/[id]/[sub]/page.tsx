'use client';

import { getCategoryById, getProductsBySubcategory } from '../../../../lib/data';
import type { Product } from '../../../../lib/data';
import ProductCard from '../../../../components/ProductCard';
import { ArrowLeft, SlidersHorizontal, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState, useMemo, use } from 'react';
import { notFound } from 'next/navigation';

export default function SubcategoryPage({ params }: { params: Promise<{ id: string; sub: string }> }) {
  const { id, sub } = use(params);
  const category = getCategoryById(id);
  const subcategory = category?.subcategories.find(s => s.id === sub);

  if (!category || !subcategory) {
    notFound();
  }

  const products = getProductsBySubcategory(id, sub);
  const [sortBy, setSortBy] = useState('relevance');
  const [showSort, setShowSort] = useState(false);

  const sortedProducts = useMemo(() => {
    const copy = [...products];
    switch (sortBy) {
      case 'price-low': return copy.sort((a, b) => a.price - b.price);
      case 'price-high': return copy.sort((a, b) => b.price - a.price);
      case 'rating': return copy.sort((a, b) => b.rating - a.rating);
      default: return copy;
    }
  }, [products, sortBy]);

  const sortLabels: Record<string, string> = {
    'relevance': 'Relevance',
    'price-low': 'Price: Low to High',
    'price-high': 'Price: High to Low',
    'rating': 'Rating'
  };

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Link href={`/categories/${id}`}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={20} />
          </div>
        </Link>
        <div style={{ flex: 1 }}>
          <h1 className="font-heading" style={{ fontSize: '1.3rem' }}>{subcategory.name}</h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{category.name} · {sortedProducts.length} products</p>
        </div>
      </div>

      {/* Sort Bar */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', position: 'relative' }}>
        <button
          onClick={() => setShowSort(!showSort)}
          className="glass-panel"
          style={{ padding: '10px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'white', fontSize: '0.85rem' }}
        >
          <SlidersHorizontal size={16} color="var(--color-saffron)" />
          Sort: {sortLabels[sortBy]}
          <ChevronDown size={14} />
        </button>

        {showSort && (
          <div className="glass-panel" style={{ position: 'absolute', top: '50px', left: 0, zIndex: 100, borderRadius: '16px', padding: '8px', minWidth: '220px', border: '1px solid rgba(255,255,255,0.1)' }}>
            {Object.entries(sortLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => { setSortBy(key); setShowSort(false); }}
                style={{
                  display: 'block', width: '100%', padding: '12px 16px', borderRadius: '12px', border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '0.9rem',
                  background: sortBy === key ? 'rgba(255,153,51,0.15)' : 'transparent',
                  color: sortBy === key ? 'var(--color-saffron)' : 'var(--text-secondary)',
                  fontWeight: sortBy === key ? 600 : 400
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Grid */}
      {sortedProducts.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: '1.2rem', marginBottom: '8px' }}>No products found</p>
          <p style={{ fontSize: '0.85rem' }}>Check back soon for new arrivals!</p>
        </div>
      )}
    </div>
  );
}
