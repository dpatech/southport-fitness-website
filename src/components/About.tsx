"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[600px] rounded-card overflow-hidden shadow-xl order-2 lg:order-1"
          >
            <Image
              src="/images/about-gym.jpg"
              alt="Gym Lovers"
              fill
              className="object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-block bg-accent px-4 py-1.5 rounded-full mb-6">
              <span className="text-primary font-bold text-xs uppercase tracking-widest">
                ABOUT SOUTHPORT FITNESS
              </span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-8 leading-tight tracking-tight">
              Built by Gym Lovers,<br />For Gym Lovers.
            </h2>
            
            <div className="space-y-6 text-lg text-text-secondary leading-relaxed mb-10">
              <p>
                We&apos;ve been part of the Lakeview community for over a decade — and we&apos;re proud to be the only locally-owned, employee-owned gym on Chicago&apos;s northside.
              </p>
              <p>
                We started Southport Fitness because we were tired of the corporate gym experience: surprise charges, impossible cancellations, and sales pressure. So we built something better — a gym by gym-users, for gym-users.
              </p>
              <p>
                Easy sign-up. Transparent pricing. Real people who care about your results. That&apos;s the Southport Fitness difference.
              </p>
            </div>
            
            <Link
              href="/#membership"
              className="inline-block border-2 border-primary text-primary px-8 py-3.5 rounded-full font-bold text-lg hover:bg-primary hover:text-accent transition-all duration-300"
            >
              Explore Membership Options →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}