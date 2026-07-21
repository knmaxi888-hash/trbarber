'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark/95 to-dark/80 z-10" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-brand/5 rounded-full blur-[100px]" />
        </div>
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-[url('/barber-hero.jpg')] bg-cover bg-center opacity-30" />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 mb-8">
              <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              <span className="text-xs font-medium text-brand/80 uppercase tracking-widest">
                Barbería Premium
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            className="font-heading text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-tight mb-8"
          >
            <span className="text-light">TU ESTILO</span>
            <br />
            <span className="text-gradient">COMIENZA</span>
            <br />
            <span className="text-light">AQUÍ.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="text-light/50 text-lg md:text-xl max-w-lg leading-relaxed mb-12"
          >
            Cortes clásicos, fades perfectos, barba y colorimetría. 
            Los mejores barberos de Buenos Aires te esperan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href="#reservar">
              <Button size="xl" className="group">
                Reservar Turno
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#horarios">
              <Button variant="secondary" size="xl">
                <Clock className="mr-2 w-5 h-5" />
                Ver Horarios
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent z-20" />
    </section>
  );
}
