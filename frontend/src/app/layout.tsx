import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'TR Barber | Tu estilo comienza aquí',
  description: 'Barbería premium en Buenos Aires. Cortes clásicos, fades, barba y colorimetría. Reservá tu turno online.',
  keywords: 'barbería, corte de pelo, fade, barba, Buenos Aires, TR Barber',
  openGraph: {
    title: 'TR Barber | Tu estilo comienza aquí',
    description: 'Barbería premium. Cortes clásicos, fades, barba y colorimetría.',
    type: 'website',
    locale: 'es_AR',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "TR Barber",
              "description": "Barbería premium - Cortes clásicos, fades, barba y colorimetría",
              "priceRange": "$$",
              "openingHours": "Mo-Sa 08:00-12:00,16:00-20:00",
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-dark text-light antialiased">
        {children}
      </body>
    </html>
  );
}
