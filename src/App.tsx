import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudioEthos } from './components/StudioEthos';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string | undefined>(undefined);
  const [selectedDesignStyle, setSelectedDesignStyle] = useState<string | undefined>(undefined);

  const jumpToContactWithService = (projectType: string) => {
    setSelectedProjectType(projectType);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToContactWithStyle = (designStyle: string) => {
    setSelectedDesignStyle(designStyle);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#161513] flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <StudioEthos />
          <Services onSelectService={jumpToContactWithService} />
          <Portfolio onRequestSimilar={jumpToContactWithStyle} />
          <Process />
          <Testimonials />
          <ContactSection
            preselectedProjectType={selectedProjectType}
            preselectedDesignStyle={selectedDesignStyle}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
