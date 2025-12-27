"use client";

import { Navigation } from "@/components/Navigation";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <BackgroundGradientAnimation 
      containerClassName="min-h-screen"
      className="min-h-screen"
      interactive={true}
    >
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="py-8 text-center relative z-10">
        <p className="text-primary-foreground/60 text-sm">
          © 2025 Sachin Kumar. Built with precision.
        </p>
      </footer>
    </BackgroundGradientAnimation>
  );
};

export default Index;
