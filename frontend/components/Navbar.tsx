'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ShoppingCart, Zap, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user?.role === 'customer') {
      api.get('/api/cart').then((res) => {
        const total = res.data?.items?.reduce((sum: number, i: { qty: number }) => sum + i.qty, 0) || 0;
        setCartCount(total);
      }).catch(() => {});
    } else {
      setCartCount(0);
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-4 h-4 text-black fill-black" />
            </div>
            <span className="text-white font-bold text-xl tracking-tight">NexStore</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-[#888] hover:text-white transition-colors">Home</Link>
            <Link href="/#products" className="text-sm text-[#888] hover:text-white transition-colors">Products</Link>
            {user?.role === 'seller' && (
              <Link href="/seller" className="text-sm text-[#888] hover:text-white transition-colors flex items-center gap-1">
                <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
              </Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            {user?.role === 'customer' && (
              <Link href="/cart" className="relative p-2 text-[#888] hover:text-white transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-white text-black text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                {user.role === 'customer' && (
                  <Link href="/orders" className="hidden md:block text-sm text-[#888] hover:text-white transition-colors">
                    Orders
                  </Link>
                )}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                  <User className="w-3.5 h-3.5 text-[#888]" />
                  <span className="text-sm text-white font-medium hidden sm:block">{user.name.split(' ')[0]}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-[#888] hover:text-white transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="text-sm text-[#888] hover:text-white transition-colors px-3 py-1.5">
                  Login
                </Link>
                <Link href="/signup" className="text-sm bg-white text-black font-semibold px-4 py-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-105">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
