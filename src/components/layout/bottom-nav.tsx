'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, CalendarDays, ChartNoAxesCombined, House, UserRound } from 'lucide-react';

const items = [
  { href: '/dashboard', label: 'Home', icon: House },
  { href: '/workout', label: 'Workout', icon: Activity },
  { href: '/history', label: 'History', icon: CalendarDays },
  { href: '/reports', label: 'Reports', icon: ChartNoAxesCombined },
  { href: '/profile', label: 'Profile', icon: UserRound },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(`${href}/`));
        return (
          <Link key={href} href={href} className={`nav-item${active ? ' active' : ''}`} aria-current={active ? 'page' : undefined}>
            <Icon size={19} strokeWidth={active ? 2.4 : 1.8} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
