'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { getAppUrl } from '@/lib/api';

const LINKS = [
  { href: '#produto', label: 'Produto' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#planos', label: 'Planos' },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const anchor = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="max-w-5xl mx-auto bg-white rounded-full shadow-[0_8px_30px_rgba(15,35,24,0.12)] h-16 flex items-center justify-between px-3 sm:px-5">
        <a href={anchor('#topo')} className="flex items-center gap-2 pl-2">
          <Image src="/logos/rebuy-icon-light.svg" alt="Rebuy" width={22} height={19} priority />
          <span className="font-display text-xl tracking-tight text-ink leading-none pt-1">
            rebuy
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={anchor(link.href)}
              className="text-sm font-semibold text-ink/70 hover:text-ink transition"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={getAppUrl()}
            className="text-sm font-semibold text-ink/70 hover:text-ink transition hidden sm:block px-3"
          >
            Entrar
          </a>
          <a
            href={anchor('#waitlist')}
            className="text-sm font-bold bg-coral text-white px-5 py-2.5 rounded-full hover:bg-coral-deep transition"
          >
            Entrar na lista
          </a>
        </div>
      </nav>
    </header>
  );
}
