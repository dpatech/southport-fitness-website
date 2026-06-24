"use client";

import { Star, Tag, Home, Mail, UserCheck, CreditCard } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const highLights = [
  {
    icon: <Star className="text-primary" size={24} />,
    title: "Free First Workout",
    text: "New to Southport? Come in during staffed hours and your first workout is on us. One per customer. (Excludes holidays and unstaffed hours.)",
    cta: "Learn How →"
  },
  {
    icon: <Tag className="text-primary" size={24} />,
    title: "Cash & Multi-Pass Discount",
    text: "Save more when you pay with cash or opt for a multi-pass payment option. Ask us during your visit.",
    cta: "Inquire Now →"
  },
  {
    icon: <Home className="text-primary" size={24} />,
    title: "Lakeview Neighbor Discount",
    text: "Live within 1.5 miles of the gym? Bring a lease or ID to verify your address and unlock a lower membership rate.",
    cta: "Verify Address →"
  }
];

const steps = [
  {
    icon: <Mail size={24} />,
    title: "Email or Visit During Staffed Hours",
    text: "Contact us with your name, date of interest, and cell number."
  },
  {
    icon: <UserCheck size={24} />,
    title: "Get Set Up",
    text: "Easy sign-up, no long-term contracts, no hidden fees."
  },
  {
    icon: <CreditCard size={24} />,
    title: "Pick Up Your Access Card",
    text: "Visit during staffed hours to collect your 24/7 access card and start training."
  }
];

export default function Membership() {
  return (
    <section id="membership" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
            MEMBERSHIP
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-6">
            Simple Pricing. Zero Surprises.
          </h2>
          <p className="text-lg text-text-secondary">
            We believe a great gym shouldn&apos;t come with a confusing membership contract. Southport Fitness keeps it simple, honest, and accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {highLights.map((item, idx) => (
            <div key={idx} className="bg-background-secondary p-8 rounded-card border border-border hover:shadow-lg transition-shadow">
              <div className="mb-6 inline-block bg-white p-3 rounded-xl shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-text-secondary mb-6 leading-relaxed">
                {item.text}
              </p>
              <Link href="/#contact" className="text-primary font-bold hover:underline">
                {item.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">How to Join</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center relative z-10">
                <div className="w-16 h-16 bg-primary text-accent rounded-full flex items-center justify-center mb-6 shadow-xl border-4 border-white">
                  {step.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-text-secondary">{step.text}</p>
              </div>
            ))}
            {/* Connector line for desktop */}
            <div className="hidden lg:block absolute top-8 left-[15%] right-[15%] h-0.5 bg-border -z-0"></div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-accent/10 border-l-4 border-accent p-8 rounded-r-card mb-12">
            <h4 className="text-xl font-bold mb-4">Staff Available:</h4>
            <div className="space-y-2 text-lg">
              <p>Monday, Tuesday & Thursday: <span className="font-bold">4pm – 8pm</span></p>
              <p>3413 N Southport, Chicago, IL 60657</p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/#contact"
              className="inline-block bg-primary text-accent px-10 py-4 rounded-full font-extrabold text-xl hover:scale-105 transition-transform shadow-xl mb-6"
            >
              Claim Your Free First Workout
            </Link>
            <p className="text-text-muted text-sm italic">
              First workout offer valid during staffed hours only. Excludes holidays. Day pass fee applies after the first free session.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}