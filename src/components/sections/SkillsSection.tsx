"use client";

import { motion } from "framer-motion";
import { 
  Cpu, 
  Wrench, 
  Search, 
  FlaskConical, 
  ShieldCheck, 
  TestTube, 
  FileText,
  Zap
} from "lucide-react";

const skillCategories = [
  {
    icon: TestTube,
    title: "PCBA Testing",
    level: 95,
    skills: ["In-Circuit Testing (ICT)", "Functional Testing (FCT)", "Boundary Scan", "AOI Inspection"]
  },
  {
    icon: Wrench,
    title: "SMD & THT Soldering",
    level: 92,
    skills: ["Fine-pitch SMD", "BGA Rework", "Through-hole Assembly", "Hot Air Reflow"]
  },
  {
    icon: Search,
    title: "Fault Diagnosis",
    level: 88,
    skills: ["Root Cause Analysis", "Signal Tracing", "Component Testing", "Thermal Imaging"]
  },
  {
    icon: FlaskConical,
    title: "R&D Prototyping",
    level: 85,
    skills: ["Prototype Assembly", "Design Validation", "Test Development", "Iteration Support"]
  },
  {
    icon: ShieldCheck,
    title: "ESD Compliance",
    level: 90,
    skills: ["ESD-Safe Handling", "Workstation Setup", "Audit Compliance", "Training Delivery"]
  },
  {
    icon: Cpu,
    title: "ICT / FCT Testing",
    level: 93,
    skills: ["Test Fixture Design", "Program Development", "Yield Analysis", "Debug Support"]
  },
  {
    icon: FileText,
    title: "Documentation & QA",
    level: 87,
    skills: ["Work Instructions", "Quality Reports", "Process Documentation", "SOP Development"]
  },
  {
    icon: Zap,
    title: "Equipment Operation",
    level: 90,
    skills: ["Oscilloscopes", "Multimeters", "Power Supplies", "Soldering Stations"]
  }
];

export function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative z-10">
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
            Technical Skills
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            Technical competencies developed through hands-on experience
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-2xl p-6 group cursor-default"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors duration-300">
                <category.icon className="w-7 h-7 text-accent group-hover:text-accent transition-colors duration-300" />
              </div>

              {/* Title */}
              <h3 className="font-bold text-primary-foreground mb-3">{category.title}</h3>

              {/* Progress Bar */}
              <div className="relative h-2 bg-primary-foreground/10 rounded-full overflow-hidden mb-4">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${category.level}%` }}
                  viewport={{ once: false }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "easeOut" }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
                />
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-2 py-1 rounded-md bg-primary-foreground/10 text-primary-foreground/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
