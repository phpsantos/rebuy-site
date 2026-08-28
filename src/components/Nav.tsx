'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getAppUrl } from '@/lib/api';

const LINKS = [
  { href: '#produto', label: 'Produto' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#planos', label: 'Planos' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-2">
          <Image src="/logos/rebuy-icon-dark.svg" alt="Rebuy" width={26} height={22} priority />
          <span className="font-bold text-white">Rebuy</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={getAppUrl()}
            className="text-sm text-slate-300 hover:text-white transition hidden sm:block"
          >
            Entrar
          </a>
          <a
            href="#waitlist"
            className="text-sm font-semibold bg-white text-slate-950 px-4 py-2 rounded-full hover:bg-slate-200 transition"
          >
            Entrar na lista
          </a>
        </div>
      </nav>
    </header>
  );
}
