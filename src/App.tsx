import React, { useEffect } from 'react';
import { ScrollProgress } from '@/src/components/shared/ScrollProgress';
import { CustomCursor } from '@/src/components/shared/CustomCursor';
import { Navbar } from '@/src/components/shared/Navbar';
import { Hero } from '@/src/components/hero/Hero';
import { About } from '@/src/components/about/About';
import { SkillsGrid } from '@/src/components/skills/SkillsGrid';
import { Timeline } from '@/src/components/experience/Timeline';
import { ProjectsGrid } from '@/src/components/projects/ProjectsGrid';
import { Certifications } from '@/src/components/certifications/Certifications';
import { ContactForm } from '@/src/components/contact/ContactForm';
import { Footer } from '@/src/components/shared/Footer';
import { initSmoothScroll } from '@/src/lib/smoothScroll';

export default function App() {
  useEffect(() => {
    // Initialize Lenis smooth scrolling engine
    const lenis = initSmoothScroll();

    return () => {
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-[#F5F5F7] font-sans antialiased selection:bg-purple-500/30 selection:text-purple-200 relative overflow-x-hidden">
      {/* Viewport Top Progress Indicator */}
      <ScrollProgress />

      {/* Trailing Pointer Cursor */}
      <CustomCursor />

      {/* Floating Header Navigation */}
      <Navbar />

      {/* Main Page Content Assembly */}
      <main>
        {/* 00. Hero with 3D Abstract Canvas */}
        <Hero />

        {/* 01. About Me & Education */}
        <About />

        {/* 02. Skills & Tech Stack */}
        <SkillsGrid />

        {/* 03. Experience Timeline */}
        <Timeline />

        {/* 04. Selected Works & Projects */}
        <ProjectsGrid />

        {/* 05. Certifications & Leadership */}
        <Certifications />

        {/* 06. Get In Touch & Contact */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
