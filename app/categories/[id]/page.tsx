'use client';

import { getCategoryById, getProductsByCategory, CATEGORIES } from '../../../lib/data';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { notFound } from 'next/navigation';
import { use } from 'react';

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const category = getCategoryById(id);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategory(id);

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px 100px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
        <Link href="/categories">
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={20} />
          </div>
        </Link>
        <div>
          <h1 className="font-heading" style={{ fontSize: '1.5rem' }}>{category.name}</h1>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{products.length} products</p>
        </div>
      </div>

      {/* Category Banner */}
      <div style={{ position: 'relative', height: '160px', borderRadius: '24px', overflow: 'hidden', marginBottom: '32px' }}>
        <img src={category.image} alt={category.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(11,9,15,0.9), rgba(11,9,15,0.2))', display: 'flex', alignItems: 'flex-end', padding: '24px' }}>
          <div>
            <span style={{ fontSize: '2rem', marginRight: '12px' }}>{category.icon}</span>
            <span className="font-heading" style={{ fontSize: '1.5rem' }}>Explore {category.name}</span>
          </div>
        </div>
      </div>

      {/* Subcategories */}
      <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Subcategories</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {category.subcategories.map((sub, idx) => {
          const subProducts = products.filter(p => p.subcategory === sub.id);
          return (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={sub.id}
            >
              <Link href={`/categories/${id}/${sub.id}`}>
                <div className="glass-panel" style={{ borderRadius: '16px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,153,51,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                    {category.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '2px' }}>{sub.name}</h4>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{subProducts.length} products</p>
                  </div>
                  <ChevronRight size={20} color="var(--text-secondary)" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
