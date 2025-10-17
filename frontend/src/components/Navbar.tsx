// ai_marketing_automation/frontend/src/components/Navbar.tsx

'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, Link2, ImageIcon, Clock, Terminal, LogOut } from 'lucide-react';

const nav = [
  { href: '/', label: 'Home', icon: <Home size={16}/> },
  { href: '/connect', label: 'Connect', icon: <Link2 size={16}/> },
  { href: '/create', label: 'Create', icon: <ImageIcon size={16}/> },
  { href: '/schedule', label: 'Schedule', icon: <Clock size={16}/> },
  { href: '/admin', label: 'Admin', icon: <Terminal size={16}/> }
];

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <header className="bg-white/70 backdrop-blur sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-5xl mx-auto flex items-center justify-between py-3 px-4">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="logo" className="w-9 h-9"/>
          <span className="font-semibold text-slate-800">Social Scheduler</span>
        </Link>

        <nav className="flex gap-2 items-center">
          {nav.map(item => {
            const active = path === item.href;
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${active ? 'bg-brand text-white' : 'text-slate-700 hover:bg-slate-50'}`}>
                {item.icon}{item.label}
              </Link>
            );
          })}
          <button onClick={logout} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50">
            <LogOut size={16}/> Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
