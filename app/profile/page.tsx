'use client';

import BottomNav from '../../components/BottomNav';
import { Settings, LogOut, PackageSearch, Heart, MapPin, Bell, ChevronRight, User as UserIcon, Shield, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const profileMenu = [
    { id: 'orders', label: 'My Orders', icon: PackageSearch, path: '/orders', badge: '1 trackable' },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, path: '/wishlist', badge: '4 items' },
    { id: 'addresses', label: 'Delivery Addresses', icon: MapPin, path: '/addresses', badge: '' },
    { id: 'payment', label: 'Payment Methods', icon: CreditCard, path: '/', badge: '' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/', badge: '3 new' },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield, path: '/', badge: '' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/', badge: '' },
  ];

  return (
    <>
      <div style={{ minHeight: '100vh', padding: '24px 20px 100px 20px' }}>
        <h1 className="font-heading" style={{ fontSize: '1.8rem', marginBottom: '24px' }}>Profile</h1>
        
        {/* User Badge */}
        <div className="glass-panel" style={{ borderRadius: '24px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px', position: 'relative', overflow: 'hidden' }}>
           <div style={{
             position: 'absolute', right: '-40px', top: '-40px',
             width: '150px', height: '150px',
             background: 'linear-gradient(135deg, var(--color-purple-light), transparent)',
             borderRadius: '50%',
             filter: 'blur(30px)',
             opacity: 0.5
           }}></div>
           
           <div style={{ width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', border: '2px solid var(--color-saffron)', flexShrink: 0 }}>
             <img src="https://ui-avatars.com/api/?name=Mohamad+Fayas&background=FF9933&color=fff&size=150" alt="Profile" style={{ width: '100%', height: '100%' }} />
           </div>
           
           <div>
             <h2 className="font-heading" style={{ fontSize: '1.3rem', marginBottom: '4px' }}>Mohamad Fayas</h2>
             <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '4px' }}>+91 98765 43210</p>
             <p style={{ color: 'var(--color-saffron)', fontSize: '0.8rem', fontWeight: 600 }}>Bazaar Premium Member</p>
           </div>
           
           <button style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
             <UserIcon size={18} />
           </button>
        </div>

        {/* Menu Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '40px' }}>
          {profileMenu.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.id} href={item.path}>
                <div className="glass-panel" style={{ borderRadius: '16px', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color="var(--color-saffron)" />
                  </div>
                  
                  <span style={{ fontSize: '1.05rem', fontWeight: 500, flex: 1 }}>{item.label}</span>
                  
                  {item.badge && (
                    <span style={{ fontSize: '0.7rem', background: 'var(--color-purple)', color: 'white', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                      {item.badge}
                    </span>
                  )}
                  
                  <ChevronRight size={18} color="var(--text-secondary)" />
                </div>
              </Link>
            )
          })}
        </div>
        
        {/* Logout */}
        <button className="glass-panel" style={{ width: '100%', padding: '16px', borderRadius: '16px', border: '1px solid rgba(231, 76, 60, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer', background: 'rgba(231, 76, 60, 0.05)', color: 'var(--danger)' }}>
          <LogOut size={20} />
          <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>Log Out</span>
        </button>
        
        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '24px' }}>App Version 1.0.0</p>
      </div>

      <BottomNav />
    </>
  );
}
