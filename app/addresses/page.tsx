'use client';

import { ArrowLeft, MapPin, Plus, MoreVertical, Check } from 'lucide-react';

export default function AddressesPage() {
  const addresses = [
    {
      id: 1,
      name: 'Mohamad Fayas',
      type: 'Home',
      phone: '+91 98765 43210',
      address: '123 Premium Villa, 4th Cross Road\nIndiranagar, Bangalore\nKarnataka - 560038',
      isDefault: true
    },
    {
      id: 2,
      name: 'Mohamad Fayas',
      type: 'Office',
      phone: '+91 98765 43210',
      address: 'Tech Park Tower B, 10th Floor\nWhitefield, Bangalore\nKarnataka - 560066',
      isDefault: false
    }
  ];

  return (
    <div style={{ minHeight: '100vh', padding: '24px 20px', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <button onClick={() => window.history.back()} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div className="glass-panel" style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <ArrowLeft size={20} />
          </div>
        </button>
        <h1 className="font-heading" style={{ fontSize: '1.5rem', flex: 1 }}>Saved Addresses</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {addresses.map((addr) => (
          <div key={addr.id} className="glass-panel" style={{ borderRadius: '20px', padding: '20px', position: 'relative', border: addr.isDefault ? '1px solid var(--color-saffron)' : '1px solid transparent' }}>
            {/* Context Menu Icon */}
            <button style={{ position: 'absolute', top: '20px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
              <MoreVertical size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', paddingRight: '24px' }}>
              <div style={{ padding: '8px', background: addr.isDefault ? 'rgba(255,153,51,0.1)' : 'rgba(255,255,255,0.05)', borderRadius: '50%' }}>
                <MapPin size={24} color={addr.isDefault ? 'var(--color-saffron)' : 'var(--text-secondary)'} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{addr.name}</h3>
                  <span style={{ fontSize: '0.65rem', padding: '2px 8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    {addr.type}
                  </span>
                </div>
                
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '12px', whiteSpace: 'pre-line' }}>
                  {addr.address}
                </p>
                <span style={{ fontSize: '0.85rem', color: 'var(--white)' }}>{addr.phone}</span>
                
                {addr.isDefault && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '12px', color: 'var(--success)' }}>
                     <Check size={14} />
                     <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Default Address</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Add Button */}
      <button 
        style={{
          position: 'fixed', bottom: '32px', right: '20px',
          width: '64px', height: '64px', borderRadius: '32px',
          background: 'linear-gradient(135deg, var(--color-saffron), var(--color-purple))',
          border: 'none', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 10px 20px rgba(255, 153, 51, 0.4)',
          cursor: 'pointer', zIndex: 10
        }}
      >
        <Plus size={32} />
      </button>
    </div>
  );
}
