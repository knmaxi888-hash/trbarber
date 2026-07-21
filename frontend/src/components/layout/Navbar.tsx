'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Scissors } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#horarios', label: 'Horarios' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#reservar', label: 'Reservar' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-strong shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center group-hover:bg-brand/20 transition-all duration-300">
              <Scissors className="w-5 h-5 text-brand" />
            </div>
            <span className="font-heading text-3xl tracking-wider text-brand">
              TR BARBER
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-light/70 hover:text-brand transition-colors duration-300 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="ml-4">
                Admin
              </Button>
            </Link>
            <Link href="#reservar">
              <Button size="sm" className="ml-2">
                Reservar Turno
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden text-light/70 hover:text-brand transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-white/5"
          >
            <div className="px-6 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-light/70 hover:text-brand hover:bg-white/5 rounded-xl transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/admin" onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full mt-2">
                  Admin
                </Button>
              </Link>
              <Link href="#reservar" onClick={() => setMobileOpen(false)}>
                <Button className="w-full mt-2">
                  Reservar Turno
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
