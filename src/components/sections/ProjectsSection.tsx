"use client";

import { motion } from "framer-motion";
import { ExternalLink, Wrench, Target, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "PCB Fault Diagnosis Mini-Project",
    objective: "Detect common PCB issues including open circuits, short circuits, and incorrect component placement",
    tools: ["Multimeter", "Power Supply", "Continuity Testing"],
    outcome: "Improved diagnostic speed and accuracy through structured troubleshooting flow",
    metrics: "Enhanced Diagnostics"
  },
  {
    title: "SMD & Through-Hole Soldering Precision",
    objective: "Enhance soldering precision through practice-based improvement cycles using scrap and test PCBs",
    tools: ["Soldering Station", "Scrap PCBs", "Test Boards"],
    outcome: "Reduced solder bridge defects by applying controlled heat techniques and optimized tip selection",
    metrics: "~30% Efficiency Gain"
  },
  {
    title: "R&D Prototype Assembly Support",
    objective: "Assemble small-scale prototype circuits simulating real R&D environments",
    tools: ["Multi-layer PCBs", "Wiring Tools", "Testing Equipment"],
    outcome: "Strengthened hands-on understanding of multi-layer PCB behaviour and wiring techniques",
    metrics: "Industry Workflow"
  },
  {
    title: "Arduino-Based Microcontroller Circuit",
    objective: "Learn digital/analog electronics through LED and sensor interface circuits development",
    tools: ["Arduino", "LEDs", "Sensors", "Basic Components"],
    outcome: "Gained foundational experience beneficial for PCB testing and debugging",
    metrics: "Skill Development"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding relative z-10">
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
            Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            Key projects demonstrating practical engineering impact
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="h-full bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-2xl p-6 flex flex-col border-t-4 border-t-transparent group-hover:border-t-accent transition-colors duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold text-primary-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <ExternalLink className="w-5 h-5 text-primary-foreground/40 group-hover:text-accent transition-colors" />
                </div>

                {/* Objective */}
                <div className="flex items-start gap-2 mb-4">
                  <Target className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <p className="text-sm text-primary-foreground/70">{project.objective}</p>
                </div>

                {/* Tools */}
                <div className="flex items-start gap-2 mb-4">
                  <Wrench className="w-4 h-4 text-accent mt-1 flex-shrink-0" />
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs px-2 py-0.5 rounded bg-accent/20 text-accent"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Outcome */}
                <div className="flex items-start gap-2 mt-auto">
                  <TrendingUp className="w-4 h-4 text-emerald mt-1 flex-shrink-0" />
                  <p className="text-sm text-primary-foreground/70">{project.outcome}</p>
                </div>

                {/* Metrics Badge */}
                <div className="mt-4 pt-4 border-t border-primary-foreground/10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald/20 text-emerald text-sm font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                    {project.metrics}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
