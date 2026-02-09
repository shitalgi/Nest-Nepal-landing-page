import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import PricingSection from '@/components/PricingSection/PricingSection';
import Solutions from '@/components/Solutions/Solutions';
import FAQ from '@/components/FAQ/FAQ';
import ContactCTA from '@/components/ContactCTA/ContactCTA';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PricingSection />
      <Solutions />
      <FAQ />
      <ContactCTA />
      <Footer />
    </main>
  );
}
