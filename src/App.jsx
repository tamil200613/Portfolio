import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecruiterSnapshot from './components/RecruiterSnapshot';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import GitHubSection from './components/GitHub';
import LinkedInSection from './components/LinkedInSection';
import Contact from './components/Contact';
import ResumeCTA from './components/ResumeCTA';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />
      
      <main style={{ flex: 1 }}>
        <Hero />
        <RecruiterSnapshot />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <GitHubSection />
        <LinkedInSection />
        <Contact />
        <ResumeCTA onOpenModal={() => setIsResumeModalOpen(true)} />
      </main>

      <Footer />

      {/* Online Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
