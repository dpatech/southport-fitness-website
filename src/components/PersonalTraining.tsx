"use client";

import Image from "next/image";
import Link from "next/link";
import { User, Users, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

export default function PersonalTraining() {
  return (
    <section id="personal-training" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-accent px-4 py-1.5 rounded-full mb-6">
              <span className="text-primary font-bold text-xs uppercase tracking-widest">
                PERSONAL TRAINING
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-8 leading-tight tracking-tight">
              Your Goals. Your Program. Your Results.
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed mb-10">
              <p>
                Our one-on-one personal training is a fully customizable program designed around your specific fitness needs. Your trainer works with you to set meaningful goals, track your progress, and keep you accountable.
              </p>
              <p>
                Whether you&apos;re preparing for a race, recovering from an injury, or simply need guidance to restart your fitness routine — our trainers are here to guide you every step of the way.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-background-secondary rounded-xl flex items-center justify-center text-primary">
                  <User size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary mb-1">One-on-One Training</h4>
                  <p className="text-sm text-text-secondary leading-snug">Fully personalized attention and a program built entirely around your goals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-background-secondary rounded-xl flex items-center justify-center text-primary">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text-primary mb-1">Small Group Training</h4>
                  <p className="text-sm text-text-secondary leading-snug">The perfect balance of personal attention and team motivation. Train alongside others, grow together.</p>
                </div>
              </div>
            </div>
            
            <Link
              href="/#contact"
              className="inline-block bg-primary text-accent px-10 py-4 rounded-full font-extrabold text-lg hover:scale-105 transition-transform shadow-xl mb-4"
            >
              Inquire About Personal Training →
            </Link>
            <p className="text-text-muted text-sm">
              Email <span className="text-primary font-medium">info@southportfitness.com</span> to get started. Include your name and training goals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[600px] rounded-card overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/pt-session.jpg"
              alt="Personal Training"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-background-secondary rounded-card p-10 flex flex-col md:flex-row items-center gap-8 border border-border"
        >
          <div className="flex-shrink-0 w-20 h-20 bg-primary text-accent rounded-full flex items-center justify-center">
            <Briefcase size={36} />
          </div>
          <div className="flex-grow text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Are You a Certified Personal Trainer?</h3>
            <p className="text-text-secondary text-lg">
              We&apos;re always open to connecting with qualified trainers. Send your certification, insurance, and resume to <span className="text-primary font-bold underline">info@southportfitness.com</span>.
            </p>
          </div>
          <Link
            href="mailto:info@southportfitness.com"
            className="flex-shrink-0 text-primary font-bold text-lg hover:underline"
          >
            Apply Now →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}