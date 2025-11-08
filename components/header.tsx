'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { track } from '@/lib/analytics';

const PRIMARY_NAV = [
  { label: 'Network', href: '#network', id: 'network', kind: 'anchor' as const },
  { label: 'Sniping', href: '#sniping-engine', id: 'sniping-engine', kind: 'anchor' as const },
  { label: 'DEX Pools', href: '/dex-pools', id: 'dex-pools', kind: 'route' as const },
  { label: 'Pricing', href: '#pricing', id: 'pricing', kind: 'anchor' as const },
  { label: 'Security', href: '#security', id: 'security', kind: 'anchor' as const },
  { label: 'Methodology', href: '/methodology', id: 'methodology', kind: 'route' as const },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string | null>(null);

  // Scroll spy for landing anchors
  React.useEffect(() => {
    if (pathname !== '/') return;
    const targets = PRIMARY_NAV.filter(n => n.kind === 'anchor')
      .map(n => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries
          .filter(e => e.isIntersecting || e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (entry?.target?.id) setActiveId(entry.target.id);
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.25, 0.6, 1] }
    );
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  const isActive = (item: typeof PRIMARY_NAV[number]) => {
    if (item.kind === 'route') return pathname?.startsWith(item.href);
    return activeId === item.id;
  };

  const onNavClick = (item: typeof PRIMARY_NAV[number]) => {
    if (item.kind === 'anchor') {
      const el = document.getElementById(item.id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setOpen(false);
        track?.('nav_click', { location: 'header', target: item.id });
      }
    } else {
      track?.('nav_click', { location: 'header', target: 'methodology' });
    }
  };

  const launchHref = process.env.NEXT_PUBLIC_TELEGRAM_DEEPLINK || '#';

  return (
    <header role="banner" className="fixed inset-x-0 top-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10">
      <div className="absolute inset-x-0 -bottom-px h-px bg-[linear-gradient(90deg,transparent,rgba(227,179,65,0.5),transparent)] pointer-events-none" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--goldText)] rounded-md">
          <Image src="/logo-gold.svg" alt="Rust Rocket" width={28} height={28} priority />
          <span className="text-[15px] font-semibold tracking-tight text-[var(--text)]">Rust Rocket</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {PRIMARY_NAV.map(item => (
            item.kind === 'anchor' ? (
              <a
                key={item.id}
                href={item.href}
                onClick={e => { e.preventDefault(); onNavClick(item); }}
                aria-current={isActive(item) ? 'page' : undefined}
                className={[
                  'relative text-sm md:text-[15px] px-2 py-2 rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-[var(--goldText)]',
                  isActive(item) ? 'text-[var(--goldText)]' : 'text-[var(--muted)] hover:text-[var(--goldText)]',
                ].join(' ')}
              >
                {item.label}
                <span
                  className={[
                    'absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-[var(--goldText)] transition-all',
                    isActive(item) ? 'w-6 opacity-100' : 'opacity-0',
                  ].join(' ')}
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => onNavClick(item)}
                aria-current={isActive(item) ? 'page' : undefined}
                className={[
                  'text-sm md:text-[15px] px-2 py-2 rounded-md transition-colors focus-visible:ring-2 focus-visible:ring-[var(--goldText)]',
                  isActive(item) ? 'text-[var(--goldText)]' : 'text-[var(--muted)] hover:text-[var(--goldText)]',
                ].join(' ')}
              >
                {item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="hidden md:block">
          <Button
            asChild
            className="min-h-12 rounded-full bg-[var(--gold)] text-black hover:bg-[color-mix(in_srgb,var(--gold)_90%,#000)] shadow-[0_6px_18px_rgba(212,175,55,0.25)]"
            onClick={() => track?.('cta_click', { location: 'header', label: 'launch_bot' })}
          >
            <a href={launchHref} target="_blank" rel="noopener noreferrer">Launch&nbsp;Bot</a>
          </Button>
        </div>

        {/* Mobile trigger */}
        <button
          className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-md text-[var(--text)] focus-visible:ring-2 focus-visible:ring-[var(--goldText)]"
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div role="dialog" aria-modal="true" className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-black/90 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl p-4 space-y-2">
            {PRIMARY_NAV.map(item => (
              item.kind === 'anchor' ? (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={e => { e.preventDefault(); onNavClick(item); }}
                  className="block w-full rounded-lg px-4 py-4 text-[15px] text-[var(--text)] hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--goldText)]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  className="block w-full rounded-lg px-4 py-4 text-[15px] text-[var(--text)] hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--goldText)]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              )
            ))}
            <a
              href={process.env.NEXT_PUBLIC_TELEGRAM_DEEPLINK || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => { setOpen(false); track?.('cta_click', { location: 'header_mobile', label: 'launch_bot' }); }}
              className="block text-center rounded-full bg-[var(--gold)] text-black py-3 font-semibold"
            >
              Launch&nbsp;Bot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
