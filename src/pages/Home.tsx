import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedGrid from '@/components/FeaturedGrid';
import EditorialBanner from '@/components/EditorialBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <FeaturedGrid />
      <EditorialBanner />
      <Footer />
    </div>
  );
}
