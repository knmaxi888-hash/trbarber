'use client';

import { motion } from 'framer-motion';
import { Scissors, Paintbrush, Sparkles, User, ChevronRight } from 'lucide-react';

const services = [
  {
    title: 'CORTE CLÁSICO',
    description: 'El corte tradicional que nunca pasa de moda. Precisión y estilo en cada detalle.',
    icon: Scissors,
    price: 'Desde $5.000',
    image: '/services/classic.jpg',
  },
  {
    title: 'FADE',
    description: 'Degradado perfecto con las técnicas más modernas del momento.',
    icon: Sparkles,
    price: 'Desde $6.000',
    image: '/services/fade.jpg',
  },
  {
    title: 'BARBA',
    description: 'Diseño y perfilado profesional para una barba impecable.',
    icon: User,
    price: 'Desde $4.000',
    image: '/services/beard.jpg',
  },
  {
    title: 'COLORIMETRÍA',
    description: 'Color profesional que transforma tu look con resultados naturales.',
    icon: Paintbrush,
    price: 'Desde $8.000',
    image: '/services/color.jpg',
  },
  {
    title: 'PERFILADO',
    description: 'Perfilado preciso de cejas, nuca y laterales para un look limpio.',
    icon: Scissors,
    price: 'Desde $3.000',
    image: '/services/profile.jpg',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-32 px-6 lg:px-8 relative">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand/5 rounded-full blur-[150px] translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand/20 mb-6">
            <Scissors size={14} className="text-brand" />
            <span className="text-xs font-medium text-brand/80 uppercase tracking-widest">
              Servicios
            </span>
          </div>
          <h2 className="font-heading text-6xl md:text-8xl tracking-tight text-light mb-4">
            NUESTROS <span className="text-gradient">SERVICIOS</span>
          </h2>
          <p className="text-light/40 text-lg max-w-md mx-auto">
            Cada servicio está diseñado para ofrecerte la mejor experiencia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden border border-white/5 bg-dark-card hover:border-brand/20 transition-all duration-500 hover:shadow-[0_0_40px_rgba(166,255,0,0.08)] hover:-translate-y-1 ${
                index >= 3 ? 'sm:col-span-1 lg:col-span-1' : ''
              } ${index === 3 ? 'lg:col-span-1' : ''} ${index === 4 ? 'lg:col-span-1 sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="relative h-48 bg-gradient-to-br from-dark-card to-dark overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <service.icon
                    size={48}
                    className="text-brand/30 group-hover:text-brand/50 transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-medium text-brand/70 bg-brand/10 px-3 py-1 rounded-full border border-brand/20">
                    {service.price}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-2xl tracking-wide text-light mb-2 group-hover:text-brand transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-light/40 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-brand/60 group-hover:text-brand text-sm font-medium transition-colors">
                  Reservar
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
