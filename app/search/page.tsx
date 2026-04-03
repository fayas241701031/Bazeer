'use client';

import { ALL_PRODUCTS } from '../../lib/data';
import ProductCard from '../../components/ProductCard';
import { ArrowLeft, Search as SearchIcon, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = query.length >= 2
    ? ALL_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.subcategory.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 40px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'white' }}>
          <ArrowLeft size={24} />
        </button>
        <div style={{ position: 'relative', flex: 1 }}>
          <div style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}>
            <SearchIcon size={18} color="var(--text-secondary)" />
          </div>
          <input
            type="text" placeholder="Search products, brands..."
            value={query} onChange={(e) => setQuery(e.target.value)} autoFocus
            className="glass-panel"
            style={{ width: '100%', padding: '16px 40px 16px 44px', borderRadius: '16px', border: '1px solid var(--color-saffron)', color: 'var(--white)', fontSize: '0.95rem', outline: 'none', fontFamily: 'var(--font-jakarta)' }}
          />
          {query && (
            <button onClick={() => setQuery('')} style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={18} color="var(--text-secondary)" />
            </button>
          )}
        </div>
      </div>

      {query.length >= 2 && (
        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>
          {results.length} results for &quot;{query}&quot;
        </p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!query && (
        <div>
          <h3 className="font-heading" style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Popular Searches</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['Nike Shoes', 'Laptops', 'Watches', 'Lipstick', 'Headphones', 'Jeans', 'Saree', 'iPhone', 'Books', 'Baby'].map((term) => (
              <span key={term} className="glass-panel" onClick={() => setQuery(term)} style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                {term}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
