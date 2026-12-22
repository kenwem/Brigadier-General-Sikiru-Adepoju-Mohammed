import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { MonogramCrest } from './MonogramCrest';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/biography', label: 'Biography' },
  { to: '/military-career', label: 'Military Career' },
  { to: '/education', label: 'Education' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/honours-and-awards', label: 'Honours & Awards' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const headerBg =
    isHome && !scrolled
      ? 'bg-gradient-to-b from-[#161820]/75 via-[#161820]/30 to-transparent'
      : 'bg-[#161820]/96 backdrop-blur-md border-b border-white/10';

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-[10.5px] uppercase tracking-[0.2em] whitespace-nowrap shrink-0 py-1.5 transition-colors duration-200 ${
      isActive ? 'text-[#e5c58e]' : 'text-white/80 hover:text-[#e5c58e]'
    }`;

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${headerBg}`}>
      {/* Desktop Classic Two-Tier Masthead */}
      <div className="hidden lg:flex flex-col items-center max-w-[1380px] mx-auto px-10 pt-5 pb-3">
        <Link
          to="/"
          aria-label="Brigadier General Sikiru Adepoju Mohammed Home"
          className="pb-3.5"
        >
          <MonogramCrest variant="light" layout="masthead" />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="w-full max-w-[1040px] flex items-center justify-center gap-9 pt-2.5 border-t border-white/12"
        >
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#c8a675]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile Compact Header */}
      <div className="lg:hidden px-5 h-16 flex items-center justify-between gap-4">
        <Link to="/" aria-label="Brigadier General Sikiru Adepoju Mohammed Home" className="min-w-0">
          <MonogramCrest variant="light" layout="inline" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="h-10 w-10 flex items-center justify-center text-white border border-white/20 shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#161820] border-t border-white/10 border-b border-white/10"
          >
            <div className="px-6 py-4 flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3 text-xs uppercase tracking-[0.18em] ${
                      isActive ? 'text-[#e5c58e]' : 'text-white/85'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
