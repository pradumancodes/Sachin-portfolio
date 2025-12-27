"use client";

import { motion } from "framer-motion";
import { 
  Gauge, 
  Zap, 
  Flame, 
  CircuitBoard, 
  Cpu, 
  Microscope,
  FileCheck,
  Shield
} from "lucide-react";

const certifications = [
  { name: "IPC-A-610", description: "Acceptability of Electronic Assemblies", icon: FileCheck },
  { name: "IPC J-STD-001", description: "Soldering Requirements", icon: Flame },
  { name: "ESD S20.20", description: "ESD Program Development", icon: Shield },
  { name: "IPC-7711/7721", description: "Rework & Repair", icon: CircuitBoard }
];

const tools = [
  { name: "Digital Multimeter", icon: Gauge },
  { name: "Oscilloscope", icon: Zap },
  { name: "Soldering Station", icon: Flame },
  { name: "Hot Air Rework", icon: Flame },
  { name: "Power Supply", icon: Zap },
  { name: "Microscope", icon: Microscope },
  { name: "ICT/FCT Systems", icon: Cpu },
  { name: "Arduino/ESP32", icon: CircuitBoard }
];

export function CertificationsSection() {
  return (
    <section id="certifications" className="section-padding relative z-10">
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
            Certifications & Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            Industry certifications and equipment proficiencies
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Certifications */}
          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-6 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-accent" />
              Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-xl p-5 text-center group cursor-default"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/30 transition-colors">
                    <cert.icon className="w-6 h-6 text-accent group-hover:text-accent transition-colors" />
                  </div>
                  <h4 className="font-bold text-primary-foreground mb-1">{cert.name}</h4>
                  <p className="text-xs text-primary-foreground/60">{cert.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-6 flex items-center gap-2">
              <Gauge className="w-5 h-5 text-accent" />
              Equipment Proficiency
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-xl p-4 text-center group cursor-default"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mx-auto mb-2 group-hover:bg-accent/30 transition-colors">
                    <tool.icon className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-xs font-medium text-primary-foreground/70 group-hover:text-primary-foreground transition-colors">
                    {tool.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
