import { useCallback, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { Demo } from './components/Demo';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LegalDocType, LegalModal } from './components/ui/LegalModal';
import { ProductPage } from './components/ProductPage';

export default function App() {
  const [selectedPlanSubject, setSelectedPlanSubject] = useState('');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  if (window.location.pathname.replace(/\/$/, '') === '/product') {
    return <ProductPage />;
  }

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectPlan = useCallback(
    (planName: string, billingCycle: 'monthly' | 'yearly') => {
      const cycleLabel = billingCycle === 'yearly' ? 'Annual' : 'Monthly';
      setSelectedPlanSubject(`NuVique Labs ${planName} Plan (${cycleLabel} Inquiry)`);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#06010A] text-white flex flex-col">
      {/* Section 01: Header */}
      <Header onNavigate={scrollToSection} />

      {/* Main Content Sections 02–10 */}
      <main className="flex-1">
        <Hero
          onExplorePlatform={() => scrollToSection('features')}
          onContactUs={() => scrollToSection('contact')}
        />
        <About />
        <HowItWorks />
        <Features />
        <Demo />
        <Pricing onSelectPlan={handleSelectPlan} />
        <Testimonials />
        <FAQ onContactClick={() => scrollToSection('contact')} />
        <Contact preselectedSubject={selectedPlanSubject} />
      </main>

      {/* Section 11: Footer */}
      <Footer
        onNavigate={scrollToSection}
        onOpenLegal={(doc) => setLegalDoc(doc)}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
