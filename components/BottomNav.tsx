'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid, ShoppingBag, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Categories', icon: Grid, path: '/categories' },
    { label: 'Cart', icon: ShoppingBag, path: '/cart', badge: 2 },
    { label: 'Profile', icon: User, path: '/profile' }
  ];

  return (
    <div 
      className="glass-panel"
      style={{ 
        position: 'fixed', 
        bottom: 0, 
        left: '50%', 
        transform: 'translateX(-50%)', 
        width: '100%', 
        maxWidth: '600px', 
        padding: '16px 24px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(21, 17, 32, 0.85)',
        paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
        zIndex: 50
      }}
    >
      {navItems.map((item) => {
        const isActive = pathname === item.path || (item.path !== '/' && pathname.startsWith(item.path));
        const Icon = item.icon;
        
        return (
          <Link href={item.path} key={item.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', position: 'relative', width: '60px' }}>
            <div style={{ position: 'relative' }}>
              <Icon 
                size={24} 
                color={isActive ? 'var(--color-saffron)' : 'var(--text-secondary)'} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              {item.badge && (
                <div style={{ position: 'absolute', top: '-4px', right: '-4px', width: '16px', height: '16px', background: 'var(--danger)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', color: 'white', fontWeight: 'bold' }}>
                  {item.badge}
                </div>
              )}
            </div>
            <span style={{ fontSize: '0.65rem', fontWeight: isActive ? 600 : 500, color: isActive ? 'var(--color-saffron)' : 'var(--text-secondary)' }}>
              {item.label}
            </span>
            
            {isActive && (
              <motion.div 
                layoutId="nav-indicator"
                style={{
                  position: 'absolute',
                  bottom: '-12px',
                  width: '30px',
                  height: '4px',
                  borderRadius: '2px',
                  background: 'var(--color-saffron)',
                  boxShadow: '0 0 10px var(--color-saffron)'
                }}
              />
            )}
          </Link>
        );
      })}
    </div>
  );
}
