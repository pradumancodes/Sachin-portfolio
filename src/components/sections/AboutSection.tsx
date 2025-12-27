"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Settings, Microscope } from "lucide-react";

const highlights = [
  {
    icon: Cpu,
    title: "R&D Expertise",
    description: "Assembled and tested prototype PCBs, assisting engineers in optimizing designs by identifying component-level issues"
  },
  {
    icon: Zap,
    title: "PCBA Testing",
    description: "Performed ICT, FCT, and manual inspection processes ensuring high-quality boards with component-level defect analysis"
  },
  {
    icon: Settings,
    title: "Soldering Mastery",
    description: "Expert in precision SMD and THT soldering techniques with 30% improved rework efficiency"
  },
  {
    icon: Microscope,
    title: "Quality & Compliance",
    description: "Maintained strict ESD and safety standards during all operations while ensuring production quality"
  }
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            Learn more about my background and expertise
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-2xl p-8"
          >
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-6">
              I'm a dedicated Electronics Technician with hands-on experience spanning PCBA manufacturing, 
              circuit testing, R&D prototype development, and production line operations. My journey in 
              electronics has equipped me with expertise in both SMD and Through-hole soldering, PCB rework, 
              and quality testing.
            </p>
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-6">
              Currently pursuing my B.Tech in Electronics & Communication Engineering while working as an 
              Electronics Technician (R&D) at Geotech Systems & Solutions Pvt. Ltd., I bridge theoretical 
              knowledge with practical industry experience.
            </p>
            <p className="text-lg text-primary-foreground/80 leading-relaxed">
              My proven track record includes improving process efficiency, reducing downtime, and delivering 
              high-quality electronic assemblies. I'm passionate about leveraging my technical expertise in 
              growth-oriented electronics and manufacturing environments.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-xl p-6 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                  <item.icon className="w-6 h-6 text-accent group-hover:text-accent transition-colors" />
                </div>
                <h3 className="font-semibold text-primary-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-primary-foreground/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
