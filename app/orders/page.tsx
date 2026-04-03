'use client';

import { ArrowLeft, Package, CheckCircle2, Truck, Box } from 'lucide-react';
import Link from 'next/link';
import { MOCK_PRODUCTS } from '../../lib/data';

export default function OrdersPage() {
  const mockOrders = [
    {
      id: 'BZ-847291',
      date: '12 Oct, 2023',
      status: 'Out for Delivery',
      total: 12499,
      item: MOCK_PRODUCTS[1] // Headphones
    },
    {
      id: 'BZ-329482',
      date: '05 Sep, 2023',
      status: 'Delivered',
      total: 4999,
      item: MOCK_PRODUCTS[0] // Watch
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Delivered': return <CheckCircle2 size={16} color="var(--success)" />;
      case 'Out for Delivery': return <Truck size={16} color="var(--color-saffron)" />;
      default: return <Box size={16} color="var(--text-secondary)" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'var(--success)';
      case 'Out for Delivery': return 'var(--color-saffron)';
      default: return 'var(--text-secondary)';
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <ArrowLeft size={20} />
          </div>
        </button>
        <h1 className="font-heading" style={{ fontSize: '1.5rem', flex: 1 }}>My Orders</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {mockOrders.map((order) => (
          <div key={order.id} className="glass-panel" style={{ borderRadius: '20px', padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>
              <div>
                <span className="font-heading" style={{ fontSize: '1.1rem', display: 'block', marginBottom: '4px' }}>{order.id}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Placed on {order.date}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: '20px' }}>
                {getStatusIcon(order.status)}
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: getStatusColor(order.status) }}>{order.status}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '12px', overflow: 'hidden', background: 'rgba(255,255,255,0.05)', flexShrink: 0 }}>
                <img src={order.item.images[0]} alt={order.item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {order.item.name}
                </h4>
                
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                  <span className="font-heading" style={{ fontSize: '1.1rem', color: 'var(--color-saffron)' }}>
                    ₹{order.total.toLocaleString('en-IN')}
                  </span>
                  
                  <Link href={`/orders/${order.id}`}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-saffron)', fontWeight: 600, textDecoration: 'underline' }}>Track</span>
                  </Link>
                </div>
              </div>
            </div>
            
            {order.status === 'Out for Delivery' && (
               <div style={{ marginTop: '16px', background: 'rgba(255,153,51,0.1)', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                 <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--color-saffron)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <Package size={16} color="black" />
                 </div>
                 <div>
                   <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block' }}>Arriving Today</span>
                   <span style={{ fontSize: '0.75rem', color: 'var(--color-saffron)' }}>By 9:00 PM</span>
                 </div>
               </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
