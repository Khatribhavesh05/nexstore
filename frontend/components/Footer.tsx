import Link from 'next/link';
import { Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#111] bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-white rounded-md flex items-center justify-center">
                <Zap className="w-4 h-4 text-black fill-black" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">NexStore</span>
            </Link>
            <p className="text-[#555] text-sm leading-relaxed">
              Your destination for premium tech & gadgets. Curated for creators, gamers, and professionals.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Shop</h4>
            <ul className="space-y-3">
              {['Laptops', 'Phones', 'Earbuds', 'Keyboards', 'Monitors'].map((item) => (
                <li key={item}>
                  <Link href={`/?category=${item.toLowerCase()}`} className="text-[#555] text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Account</h4>
            <ul className="space-y-3">
              {[
                { label: 'Login', href: '/login' },
                { label: 'Sign Up', href: '/signup' },
                { label: 'My Orders', href: '/orders' },
                { label: 'Cart', href: '/cart' },
                { label: 'Seller Dashboard', href: '/seller' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-[#555] text-sm hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Info</h4>
            <ul className="space-y-3">
              {['About Us', 'Privacy Policy', 'Terms of Service', 'Contact', 'Support'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#555] text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#111] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#333] text-sm">
            © {new Date().getFullYear()} NexStore. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[#333] text-sm">Built with Next.js & Express</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
