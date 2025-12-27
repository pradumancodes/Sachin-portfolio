"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "Geotech Systems & Solutions Pvt. Ltd., Noida",
    role: "Electronics Technician (R&D)",
    period: "June 2025 – Present",
    location: "Noida, India",
    contributions: [
      "Assembled and tested prototype PCBs for R&D projects",
      "Performed soldering and wiring for complex multi-layer circuits",
      "Conducted diagnostics, repair, and rework to support new product development",
      "Provided documentation support for prototype build processes",
      "Assisted engineers in optimizing prototype designs by identifying component-level issues"
    ]
  },
  {
    company: "C&S Electric Ltd.",
    role: "PCBA Technician & Testing Engineer",
    period: "June 2024 – February 2025",
    location: "India",
    contributions: [
      "Performed PCBA testing, troubleshooting, and component-level defect analysis",
      "Handled ICT, FCT, and manual inspection processes ensuring high-quality boards",
      "Executed rework and repair using precision SMD and THT soldering techniques",
      "Maintained compliance with ESD and safety standards during all operations",
      "Collaborated with engineers to resolve PCB design and production issues"
    ]
  },
  {
    company: "Interface Microsystems, Gurgaon",
    role: "Production Line Operator",
    period: "Dec 2022 – April 2024",
    location: "Gurgaon, India",
    contributions: [
      "Executed PCB assembly and testing as part of high-volume production",
      "Ensured machine efficiency and reduced downtime through timely intervention",
      "Calibrated production tools and fixtures to ensure consistent assembly accuracy",
      "Coordinated with quality and engineering teams to resolve production bottlenecks"
    ]
  },
  {
    company: "Wave Distilleries & Breweries Ltd., Aligarh",
    role: "Machine Operator",
    period: "April 2022 – Dec 2022",
    location: "Aligarh, India",
    contributions: [
      "Operated automated machines ensuring continuous workflow",
      "Performed basic troubleshooting and supported maintenance teams",
      "Helped reduce machine breakdown frequency by following preventive measures",
      "Monitored machine performance metrics and reported irregularities"
    ]
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative z-10">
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
            Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            My professional journey in electronics engineering
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary-foreground/20" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background shadow-lg z-10" />

              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"} pl-8 md:pl-0`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 border-l-4 border-l-accent"
                >
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary-foreground">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-accent font-medium">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-primary-foreground/60 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.contributions.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-primary-foreground/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Spacer for timeline alignment */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
