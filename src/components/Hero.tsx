"use client";

import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-accent px-4 py-1.5 rounded-full mb-6">
              <span className="text-primary font-bold text-xs uppercase tracking-widest">
                LAKEVIEW&apos;S GYM — SINCE OVER A DECADE
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-text-primary leading-[1.1] mb-6 tracking-tighter">
              Chicago&apos;s Only <br />
              <span className="text-primary">Employee-Owned</span> <br />
              Gym on the Northside.
            </h1>
            
            <p className="text-xl text-text-secondary mb-10 max-w-xl leading-relaxed">
              No hidden fees. No shady auto-renewals. Just a great gym at a great rate — open 24 hours, right in the heart of Lakeview.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/#contact"
                className="bg-primary text-accent px-8 py-4 rounded-full font-extrabold text-lg text-center hover:scale-105 transition-transform"
              >
                Claim Your Free First Workout →
              </Link>
              <Link
                href="/#membership"
                className="bg-transparent text-primary px-8 py-4 rounded-full font-bold text-lg text-center border-2 border-primary hover:bg-primary/5 transition-colors"
              >
                View Membership Options
              </Link>
            </div>
            
            <div className="flex flex-wrap gap-6 text-text-muted font-medium">
              <div className="flex items-center gap-2">
                <Check className="text-accent bg-primary rounded-full p-0.5" size={18} />
                <span>Easy Cancellation</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="text-accent bg-primary rounded-full p-0.5" size={18} />
                <span>No Hidden Fees</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="text-accent bg-primary rounded-full p-0.5" size={18} />
                <span>Open 24 Hours</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px] rounded-card overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/hero-gym.jpg"
              alt="Southport Fitness Interior"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}