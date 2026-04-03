import Link from 'next/link';
import { Product } from '../lib/data';
import { Star, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="glass-panel" style={{ 
      borderRadius: '20px', 
      padding: '12px', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '12px',
      position: 'relative'
    }}>
      {/* Wishlist Button */}
      <button 
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '50%',
          padding: '6px',
          border: 'none',
          cursor: 'pointer',
          zIndex: 10,
          backdropFilter: 'blur(4px)'
        }}
      >
        <Heart size={14} color="white" />
      </button>

      {/* Discount Badge */}
      {product.discount > 0 && (
        <span style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          background: 'var(--color-purple)',
          color: 'white',
          fontSize: '0.65rem',
          fontWeight: 'bold',
          padding: '4px 8px',
          borderRadius: '8px',
          zIndex: 10
        }}>
          {product.discount}% OFF
        </span>
      )}

      {/* Image */}
      <Link href={`/products/${product.id}`} style={{ width: '100%' }}>
        <div style={{ 
          width: '100%', 
          aspectRatio: '1', 
          background: 'rgba(255,255,255,0.02)', 
          borderRadius: '12px', 
          overflow: 'hidden',
          marginBottom: '8px'
        }}>
          <img 
            src={product.images[0]} 
            alt={product.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </Link>

      {/* Details */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Link href={`/products/${product.id}`}>
          <h4 style={{ 
            fontSize: '0.85rem', 
            fontWeight: 600, 
            marginBottom: '4px', 
            overflow: 'hidden', 
            textOverflow: 'ellipsis', 
            whiteSpace: 'nowrap' 
          }}>
            {product.name}
          </h4>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
          <Star size={12} fill="var(--color-gold)" color="var(--color-gold)" />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{product.rating}</span>
          <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', marginLeft: '4px' }}>({product.reviews})</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
          <div>
            <span className="font-heading" style={{ fontSize: '1rem', color: 'var(--color-saffron)', display: 'block' }}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textDecoration: 'line-through' }}>
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          
          <button style={{ 
            width: '32px', 
            height: '32px', 
            borderRadius: '10px', 
            background: 'var(--color-saffron)', 
            border: 'none',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(255, 153, 51, 0.3)'
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
