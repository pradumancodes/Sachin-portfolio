"use client";

import { motion } from "framer-motion";
import { MagnetizeButton } from "@/components/ui/magnetize-button";
import { Download, Mail, ChevronDown } from "lucide-react";

export function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-primary-foreground mb-6 tracking-tight"
          >
            Sachin Kumar
          </motion.h1>

          {/* Role Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: false }}
            className="text-lg sm:text-xl md:text-2xl text-primary-foreground/90 font-medium mb-8"
          >
            Electronics Technician (R&D) | PCBA Testing Engineer | Production Specialist
          </motion.p>

          {/* Professional Summary */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: false }}
            className="text-base md:text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Highly skilled Electronics Technician with hands-on experience in PCBA manufacturing,
            circuit testing, R&D prototype development, fault diagnostics, and production line operations.
            Proven track record of improving process efficiency and delivering high-quality electronic assemblies.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: false }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {/* Download Resume */}
            <a
              href="https://drive.google.com/file/d/12ET5KTKIbNUfm-Qmr2mi0SKqchL7FpT5/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagnetizeButton variant="primary" particleCount={14}>
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </MagnetizeButton>
            </a>

            {/* Contact Me */}
            <MagnetizeButton variant="secondary" onClick={scrollToContact} particleCount={14}>
              <Mail className="w-5 h-5 mr-2" />
              Contact Me
            </MagnetizeButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          viewport={{ once: false }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={scrollToAbout}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
