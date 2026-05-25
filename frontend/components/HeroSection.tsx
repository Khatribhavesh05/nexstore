'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowRight, Cpu, LayoutDashboard, Shield, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function HeroSection() {
  const { user } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const isSeller = user?.role === 'seller';

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    setTimeout(() => el.classList.add('loaded'), 50);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a1a2e_0%,_#000_60%)]" />
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
            animation: 'pulse 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(100,100,255,0.3) 0%, transparent 70%)',
            animation: 'pulse 6s ease-in-out infinite 2s',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_80%,#000_100%)]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div
        ref={heroRef}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto hero-content"
        style={{ opacity: 0, transform: 'translateY(40px)', transition: 'opacity 0.9s ease-out, transform 0.9s ease-out' }}
      >
        <style>{`.hero-content.loaded { opacity: 1 !important; transform: translateY(0) !important; }`}</style>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs text-[#888] mb-8 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          New arrivals — iPhone 15 Pro & MacBook M3 now in stock
        </div>

        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-6">
          <span className="text-gradient">The Future</span>
          <br />
          <span className="text-white">of Tech.</span>
        </h1>

        <p className="text-lg sm:text-xl text-[#666] max-w-2xl mx-auto mb-10 leading-relaxed">
          {isSeller
            ? 'Manage your store, track orders, and grow your revenue — all from one place.'
            : 'Discover premium laptops, smartphones, earbuds, keyboards and more. Curated tech for creators, gamers, and professionals.'}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {isSeller ? (
            <Link
              href="/seller"
              className="group flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              <LayoutDashboard className="w-4 h-4" />
              Go to Dashboard
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <>
              <Link
                href="/#products"
                className="group flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)]"
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              {!user && (
                <Link
                  href="/signup"
                  className="flex items-center gap-2 text-white font-medium px-8 py-4 rounded-xl border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-200"
                >
                  Sell with us
                </Link>
              )}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#555]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#444]" />
            <span>Secure Payments</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#444]" />
            <span>Fast Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#444]" />
            <span>Genuine Products</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-[#888] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent animate-pulse" />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1) translateX(-50%); }
          50% { opacity: 0.35; transform: scale(1.1) translateX(-45%); }
        }
      `}</style>
    </section>
  );
}
