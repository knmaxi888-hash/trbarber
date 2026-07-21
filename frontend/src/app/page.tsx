import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Schedules from '@/components/sections/Schedules';
import Services from '@/components/sections/Services';
import BookingSection from '@/components/sections/Booking';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Schedules />
        <Services />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
