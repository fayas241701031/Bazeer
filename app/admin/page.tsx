'use client';

import { Users, ShoppingBag, PackageOpen, LayoutDashboard, Search, Plus } from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const stats = [
    { label: 'Total Revenue', value: '₹1.2M', increase: '+15%', color: 'var(--success)' },
    { label: 'Total Orders', value: '840', increase: '+5%', color: 'var(--color-saffron)' },
    { label: 'Active Users', value: '1,240', increase: '+22%', color: 'var(--color-purple)' },
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px', background: 'var(--bg-main)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
         <div>
           <h1 className="font-heading" style={{ fontSize: '1.5rem', color: 'var(--color-saffron)' }}>Bazaar Admin</h1>
           <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Dashboard Overview</p>
         </div>
         <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden' }}>
            <img src="https://ui-avatars.com/api/?name=Admin&background=8E44AD&color=fff" alt="Admin" style={{ width: '100%', height: '100%' }} />
         </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '16px', scrollbarWidth: 'none', msOverflowStyle: 'none', marginBottom: '32px' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-panel" style={{ minWidth: '160px', padding: '20px', borderRadius: '20px', borderLeft: `4px solid ${stat.color}` }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>{stat.label}</p>
            <h3 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{stat.value}</h3>
            <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: stat.color, background: 'rgba(255,255,255,0.05)', padding: '2px 8px', borderRadius: '8px' }}>
              {stat.increase} this month
            </span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <button className="glass-panel" style={{ padding: '24px', borderRadius: '20px', border: '1px dashed var(--color-saffron)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer', background: 'rgba(255,153,51,0.05)' }}>
           <div style={{ background: 'var(--color-saffron)', borderRadius: '50%', padding: '12px', color: 'black' }}>
             <Plus size={24} />
           </div>
           <span style={{ fontWeight: 600, color: 'var(--color-saffron)' }}>Add Product</span>
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link href="/admin/products" style={{ height: '50%' }}>
            <div className="glass-panel" style={{ height: '100%', borderRadius: '16px', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <PackageOpen size={24} color="var(--color-purple)" />
              <span style={{ fontWeight: 600 }}>Manage Products</span>
            </div>
          </Link>
          <Link href="/admin/orders" style={{ height: '50%' }}>
            <div className="glass-panel" style={{ height: '100%', borderRadius: '16px', padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <ShoppingBag size={24} color="var(--success)" />
              <span style={{ fontWeight: 600 }}>Recent Orders</span>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
         <h3 className="font-heading" style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Recent Activity</h3>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
           {[1,2,3].map(i => (
             <div key={i} className="glass-panel" style={{ padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--success)' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>Order BZ-309{i} placed</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Just now</p>
                </div>
                <span className="font-heading" style={{ fontSize: '1rem', color: 'var(--color-saffron)' }}>₹4,999</span>
             </div>
           ))}
         </div>
      </div>
      
      {/* Return to App */}
      <Link href="/">
        <button style={{ width: '100%', marginTop: '32px', padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Return to Customer App
        </button>
      </Link>
    </div>
  );
}
