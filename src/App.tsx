import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ServiceModal } from './components/ServiceModal';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { BreedSection } from './components/BreedSection';
import { GallerySection } from './components/GallerySection';
import { GalleryLightbox } from './components/GalleryLightbox';
import { ProcessSection } from './components/ProcessSection';
import { BookingSection } from './components/BookingSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { GroomingService } from './data/services';
import { GALLERY_ITEMS } from './data/gallery';
import { useBookingInquiry } from './hooks/useBookingInquiry';

export default function App() {
  const [selectedService, setSelectedService] = useState<GroomingService | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const {
    formData,
    errors,
    summaryText,
    isWeekendDate,
    updateField,
    setSize,
    prefillService,
    prefillBreed,
    handleSubmit,
    editInquiry,
  } = useBookingInquiry();

  const scrollToBooking = useCallback(() => {
    const element = document.getElementById('registracija');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      prefillService(serviceTitle);
      setSelectedService(null);
      window.setTimeout(scrollToBooking, 60);
    },
    [prefillService, scrollToBooking]
  );

  const handleDiscussBreed = useCallback(
    (breedName: string) => {
      prefillBreed(breedName);
      scrollToBooking();
    },
    [prefillBreed, scrollToBooking]
  );

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#182631]">
      <Header onBookClick={scrollToBooking} />

      <main>
        <Hero onBookClick={scrollToBooking} />
        <ServicesSection onSelectService={setSelectedService} />
        <AboutSection />
        <WhyChooseSection />
        <BreedSection onDiscussBreed={handleDiscussBreed} />
        <GallerySection onOpenImage={setLightboxIndex} />
        <ProcessSection />
        <BookingSection
          formData={formData}
          errors={errors}
          summaryText={summaryText}
          isWeekendDate={isWeekendDate}
          onUpdateField={updateField}
          onSetSize={setSize}
          onSubmit={handleSubmit}
          onEdit={editInquiry}
        />
        <ReviewsSection />
        <FaqSection />
        <ContactsSection />
      </main>

      <Footer />
      <MobileBottomBar onBookClick={scrollToBooking} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onInquire={handleInquireService}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
