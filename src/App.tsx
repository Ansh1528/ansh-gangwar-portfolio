import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import detectedAssets from 'virtual:portfolio-assets';
import { profileConfig } from '@/data/profile';
import { useTheme } from '@/hooks/useTheme';
import { checkPdfAssetExists } from '@/utils/webgl';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ResumeModal } from '@/components/ui/ResumeModal';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { AnalyticsDemo } from '@/sections/AnalyticsDemo';
import { Experience } from '@/sections/Experience';
import { Projects } from '@/sections/Projects';
import { Education } from '@/sections/Education';
import { Certifications } from '@/sections/Certifications';
import { Resume } from '@/sections/Resume';
import { Contact } from '@/sections/Contact';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [introDone, setIntroDone] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [pdfAvailable, setPdfAvailable] = useState<boolean>(detectedAssets.hasResumePdf);

  const handleDownloadResume = async () => {
    const exists = pdfAvailable
      ? await checkPdfAssetExists(profileConfig.assets.resumePdfPath)
      : false;
    setPdfAvailable(exists);

    if (exists) {
      const link = document.createElement('a');
      link.href = profileConfig.assets.resumePdfPath;
      link.download = profileConfig.assets.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {!introDone && <LoadingScreen onComplete={() => setIntroDone(true)} />}

        <ScrollProgress />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onResumeAction={handleDownloadResume}
        />

        <main id="main-content">
          <Hero onResumeAction={handleDownloadResume} />
          <About />
          <Skills />
          <AnalyticsDemo />
          <Experience />
          <Projects />
          <Education />
          <Certifications />
          <Resume
            pdfAvailable={pdfAvailable}
            onViewResume={() => setResumeModalOpen(true)}
            onDownloadResume={handleDownloadResume}
          />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          open={resumeModalOpen}
          pdfAvailable={pdfAvailable}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
