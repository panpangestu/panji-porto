import { useState } from 'react';
import { CvPreviewModal } from './components/CvPreviewModal';
import { DesignLightboxModal } from './components/DesignLightboxModal';
import { DesignPortfolioSection } from './components/DesignPortfolioSection';
import { DualitySection } from './components/DualitySection';
import { ExperienceAndCredentialsSection } from './components/ExperienceAndCredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { DesignWorkItem, DisciplineTrack, ProjectItem } from './data/cvData';

export default function App() {
  const [activeTrack, setActiveTrack] = useState<DisciplineTrack>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedDesignWork, setSelectedDesignWork] = useState<DesignWorkItem | null>(null);
  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#EAE7DF] text-[#1A1D24]">
      <Navbar />

      <main>
        <HeroSection onOpenCvPreview={() => setCvPreviewOpen(true)} />

        <DualitySection activeTrack={activeTrack} onSelectTrack={setActiveTrack} />

        <ProjectsSection
          activeTrack={activeTrack}
          onSelectTrack={setActiveTrack}
          onOpenProject={setSelectedProject}
        />

        <SkillsSection />

        <ExperienceAndCredentialsSection />

        <DesignPortfolioSection onOpenDesignWork={setSelectedDesignWork} />
      </main>

      <Footer />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <DesignLightboxModal
        work={selectedDesignWork}
        onClose={() => setSelectedDesignWork(null)}
      />
      <CvPreviewModal open={cvPreviewOpen} onClose={() => setCvPreviewOpen(false)} />
    </div>
  );
}
