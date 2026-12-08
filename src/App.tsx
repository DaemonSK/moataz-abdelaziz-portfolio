import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { Hero } from './components/Hero';
import { CinematographySection } from './components/CinematographySection';
import { CameraDepartmentSection } from './components/CameraDepartmentSection';
import { CommercialsSection } from './components/CommercialsSection';
import { FilmographyTable } from './components/FilmographyTable';
import { TechnicalAndAbout } from './components/TechnicalAndAbout';
import { ContactFooter } from './components/ContactFooter';
import { CinemaLightbox, LightboxSlide } from './components/CinemaLightbox';

export function App() {
  const [lightbox, setLightbox] = useState<{
    slides: LightboxSlide[];
    index: number;
  } | null>(null);

  const openLightbox = (slides: LightboxSlide[], index: number) => {
    setLightbox({ slides, index });
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F2EFE9]">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <CinematographySection onOpenLightbox={openLightbox} />
        <CameraDepartmentSection onOpenLightbox={openLightbox} />
        <CommercialsSection />
        <FilmographyTable onOpenLightbox={openLightbox} />
        <TechnicalAndAbout />
      </main>
      <ContactFooter />

      {lightbox && (
        <CinemaLightbox
          slides={lightbox.slides}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onChangeIndex={(next) =>
            setLightbox((prev) => (prev ? { ...prev, index: next } : null))
          }
        />
      )}
    </div>
  );
}

export default App;
