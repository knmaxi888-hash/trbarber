import { Scissors, Instagram, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center">
                <Scissors className="w-5 h-5 text-brand" />
              </div>
              <span className="font-heading text-3xl tracking-wider text-brand">
                TR BARBER
              </span>
            </div>
            <p className="text-light/50 text-sm max-w-sm leading-relaxed">
              Tu estilo comienza aquí. Barbería premium con los mejores profesionales de Buenos Aires.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-wider text-brand mb-4">Navegación</h4>
            <div className="space-y-3">
              {[
                { href: '#inicio', label: 'Inicio' },
                { href: '#horarios', label: 'Horarios' },
                { href: '#servicios', label: 'Servicios' },
                { href: '#reservar', label: 'Reservar' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-light/50 hover:text-brand transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg tracking-wider text-brand mb-4">Contacto</h4>
            <div className="space-y-3">
              <a href="#" className="flex items-center gap-2 text-sm text-light/50 hover:text-brand transition-colors">
                <MapPin size={14} /> Buenos Aires, Argentina
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-light/50 hover:text-brand transition-colors">
                <Phone size={14} /> +54 11 0000 0000
              </a>
              <a href="#" className="flex items-center gap-2 text-sm text-light/50 hover:text-brand transition-colors">
                <Instagram size={14} /> @trbarber
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-light/30">
            &copy; 2026 TR Barber. Todos los derechos reservados.
          </p>
          <p className="text-xs text-light/30">
            Trabajamos únicamente con reserva abonando el 50%.
          </p>
        </div>
      </div>
    </footer>
  );
}
