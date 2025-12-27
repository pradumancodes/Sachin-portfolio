"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Electronics & Communication Engineering",
    institution: "PK University, Shivpuri (M.P.)",
    period: "2024 – Present",
    grade: "Pursuing – 3rd Year",
    highlights: [
      "Currently enrolled in 3rd year",
      "Combining work experience with academics",
      "Focus on practical electronics applications"
    ]
  },
  {
    degree: "Diploma in Electronics Engineering",
    institution: "Mahamaya Polytechnic IT, Kasganj (U.P.)",
    period: "2021",
    grade: "74.95%",
    highlights: [
      "Strong foundation in electronics fundamentals",
      "Hands-on practical training",
      "Industry-ready skill development"
    ]
  },
  {
    degree: "Intermediate (12th)",
    institution: "H.B.I.C. Aligarh | U.P. Board",
    period: "2018",
    grade: "70%",
    highlights: [
      "Science stream focus",
      "Foundation for engineering studies"
    ]
  },
  {
    degree: "High School (10th)",
    institution: "H.B.I.C. Aligarh | U.P. Board",
    period: "2016",
    grade: "80.83%",
    highlights: [
      "Strong academic performance",
      "Interest in science and technology"
    ]
  }
];

export function EducationSection() {
  return (
    <section id="education" className="section-padding relative z-10">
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
            Education
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-primary-foreground/70 max-w-2xl mx-auto"
          >
            Academic foundation in electronics engineering
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-card/20 backdrop-blur-xl border border-primary-foreground/10 rounded-2xl p-8 relative overflow-hidden"
              >
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />

                <div className="relative">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="w-7 h-7 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary-foreground mb-1">{edu.degree}</h3>
                        <p className="text-accent font-medium">{edu.institution}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2 text-primary-foreground/60">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/20 text-emerald">
                        <Award className="w-4 h-4" />
                        <span className="text-sm font-medium">{edu.grade}</span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {edu.highlights.map((highlight, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        className="flex items-center gap-2 text-sm text-primary-foreground/70"
                      >
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        {highlight}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
