"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AlertCircle, Clock, MapPin, User } from "lucide-react";

const classes = [
  {
    name: "Weight Training",
    intensity: 3,
    instructor: "Aksel Sørensen",
    studio: "Studio 2",
    description: "Learn proper form, breathing techniques, and safe warm-up methods to effectively build muscle groups and reach your peak performance threshold.",
    schedule: "Tue & Thu: 9am – 10am | Sun: 12pm – 1pm",
    tag: "MEDIUM INTENSITY",
    tagColor: "bg-secondary/10 text-secondary"
  },
  {
    name: "Pull Your Weight I",
    level: "Beginner Level",
    intensity: 3,
    instructor: "Maryam Amirpour",
    studio: "Studio 1",
    description: "A dynamic beginner class combining battle ropes, pulleys, and rope climbing to grow muscle, build endurance, and boost your metabolism.",
    schedule: "Mon & Thu: 12pm – 12:45pm | Sat: 11am – 11:45am",
    tag: "BEGINNER · MEDIUM INTENSITY",
    tagColor: "bg-secondary/10 text-secondary"
  },
  {
    name: "Pull Your Weight II",
    level: "Advanced Level",
    intensity: 5,
    instructor: "Maryam Amirpour",
    studio: "Studio 1",
    description: "A high-intensity evolution of Pull Your Weight I — built to push your cardiovascular limits and maximize calorie burn. Four prior Level I sessions recommended.",
    schedule: "Tue & Fri: 8am – 9am | Sun: 10am – 11am",
    tag: "ADVANCED · HIGH INTENSITY",
    tagColor: "bg-red-100 text-red-600",
    prerequisite: "⚠ 4 prior Level I sessions suggested"
  }
];

export default function Classes() {
  return (
    <section id="classes" className="py-24 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            GROUP FITNESS CLASSES
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-6">
            Train Together. Go Further.
          </h2>
          <p className="text-lg text-text-secondary">
            Our classes are designed to challenge you at every level — from your first session to advanced training. Led by experienced instructors in a supportive environment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {classes.map((cls, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-card border border-border p-8 flex flex-col hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${cls.tagColor}`}>
                  {cls.tag}
                </span>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                <span className="bg-background-secondary text-text-secondary px-2 py-1 rounded text-xs flex items-center gap-1">
                  <User size={12} /> {cls.instructor}
                </span>
                <span className="bg-background-secondary text-text-secondary px-2 py-1 rounded text-xs flex items-center gap-1">
                  <MapPin size={12} /> {cls.studio}
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                {cls.name}
              </h3>
              {cls.level && <p className="text-primary font-medium text-sm mb-4">{cls.level}</p>}
              
              <p className="text-text-secondary text-sm leading-relaxed mb-6 flex-grow">
                {cls.description}
              </p>

              <div className="bg-background-secondary rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 text-text-primary font-bold text-sm mb-2">
                  <Clock size={16} /> Schedule
                </div>
                <p className="text-text-secondary text-xs leading-relaxed">
                  {cls.schedule}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-text-muted uppercase">Intensity</span>
                  <span className="text-xs font-bold text-text-primary">{cls.intensity}/5</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${
                        i < cls.intensity ? (cls.intensity >= 5 ? 'bg-red-500' : 'bg-secondary') : 'bg-border'
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              {cls.prerequisite && (
                <div className="mb-6 flex items-start gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg text-xs font-medium">
                  <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                  {cls.prerequisite}
                </div>
              )}

              <Link
                href="/#contact"
                className="mt-auto block text-center py-3 rounded-full border border-primary text-primary font-bold hover:bg-primary hover:text-accent transition-all"
              >
                Join This Class →
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-text-secondary mb-8 text-lg">
            Interested in a class? Visit or contact us during staffed hours to reserve your spot.
          </p>
          <Link
            href="/#contact"
            className="inline-block border-2 border-primary text-primary px-8 py-3.5 rounded-full font-bold text-lg hover:bg-primary hover:text-accent transition-all duration-300"
          >
            Contact Us About Classes →
          </Link>
        </div>
      </div>
    </section>
  );
}