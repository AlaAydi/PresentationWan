import { useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { CHAPTERS_META } from './data/chapters';
import { useScrollProgress } from './hooks/useScrollProgress';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { IntroductionChapter } from './chapters/Introduction/IntroductionChapter';
import { LanManWanChapter } from './chapters/LanManWan/LanManWanChapter';
import { WanArchitectureChapter } from './chapters/WanArchitecture/WanArchitectureChapter';
import { WanTechnologiesChapter } from './chapters/WanTechnologies/WanTechnologiesChapter';
import { WanProtocolsChapter } from './chapters/WanProtocols/WanProtocolsChapter';
import { WanDevicesChapter } from './chapters/WanDevices/WanDevicesChapter';
import { WanSecurityChapter } from './chapters/WanSecurity/WanSecurityChapter';
import { ChallengesChapter } from './chapters/Challenges/ChallengesChapter';
import { CaseStudyChapter } from './chapters/CaseStudy/CaseStudyChapter';
import { ConclusionChapter } from './chapters/Conclusion/ConclusionChapter';
import { NetworkSimulator } from './components/NetworkTopology/NetworkSimulator';
import { PresentationMode } from './components/PresentationMode/PresentationMode';
import { PrintView } from './components/PDFExport/PrintView';
import { Footer } from './components/Footer/Footer';

export function App() {
  const [presentationOpen, setPresentationOpen] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const sectionIds = useMemo(
    () => [
      'hero',
      ...CHAPTERS_META.slice(0, 9).map((c) => c.id),
      'simulateur-wan',
      CHAPTERS_META[9].id
    ],
    []
  );

  const { progress, activeId, showBackToTop } = useScrollProgress(sectionIds);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownloadPdf = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      const { generateWanPresentationPdf } = await import('./components/PDFExport/pdfGenerator');
      generateWanPresentationPdf();
    } finally {
      window.setTimeout(() => setIsGeneratingPdf(false), 500);
    }
  };

  const handlePrintView = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#0B1D3F]">
      <Navbar
        progress={progress}
        activeId={activeId}
        onOpenPresentation={() => setPresentationOpen(true)}
        onDownloadPdf={handleDownloadPdf}
        isGeneratingPdf={isGeneratingPdf}
      />

      <main className="no-print">
        <Hero
          onStartExperience={() => scrollToSection('chapitre-1')}
          onExploreArchitecture={() => scrollToSection('chapitre-3')}
          onOpenPresentation={() => setPresentationOpen(true)}
          onDownloadPdf={handleDownloadPdf}
        />

        {/* Educational Chapters 1 to 9 */}
        <IntroductionChapter />
        <LanManWanChapter />
        <WanArchitectureChapter />
        <WanTechnologiesChapter />
        <WanProtocolsChapter />
        <WanDevicesChapter />
        <WanSecurityChapter />
        <ChallengesChapter />
        <CaseStudyChapter />

        {/* Interactive Network Topology & Packet Simulator */}
        <NetworkSimulator />

        {/* Chapter 10: Conclusion */}
        <ConclusionChapter
          onGoToSimulator={() => scrollToSection('simulateur-wan')}
          onOpenPresentation={() => setPresentationOpen(true)}
          onDownloadPdf={handleDownloadPdf}
        />
      </main>

      <Footer
        onOpenPresentation={() => setPresentationOpen(true)}
        onDownloadPdf={handleDownloadPdf}
        onPrintView={handlePrintView}
      />

      {/* Fullscreen PowerPoint-style Presentation Mode */}
      <PresentationMode
        isOpen={presentationOpen}
        onClose={() => setPresentationOpen(false)}
        onDownloadPdf={handleDownloadPdf}
      />

      {/* Print-Friendly HTML View for window.print() */}
      <PrintView />

      {/* Back to Top Button */}
      {showBackToTop && !presentationOpen && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Retour en haut"
          className="no-print fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-white border border-[#0B1D3F]/15 shadow-lg hover:shadow-xl hover:border-[#0066FF] text-[#0B1D3F] hover:text-[#0066FF] flex items-center justify-center transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

export default App;
