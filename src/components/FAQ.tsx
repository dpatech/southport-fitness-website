"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    q: "Is there a long-term contract?",
    a: "No. We keep it simple — easy sign-up and easy cancellation. No long-term contracts or hidden auto-renewals."
  },
  {
    q: "How do I sign up for a membership?",
    a: "Email us at info@southportfitness.com with your name, the date you're interested in starting, and your cell number. Or visit us during staffed hours: Monday, Tuesday & Thursday from 4pm–8pm."
  },
  {
    q: "Can I try the gym before committing?",
    a: "Absolutely. Your first workout is free when you visit during staffed hours. This offer is valid once per customer and excludes holidays."
  },
  {
    q: "What are the staffed hours?",
    a: "Our team is on-site Monday, Tuesday, and Thursday from 4pm–8pm. The gym itself is open 24 hours, 7 days a week with your access card."
  },
  {
    q: "How do I get my access card?",
    a: "After signing up for a membership, visit the gym during staffed hours to pick up your 24/7 access card."
  },
  {
    q: "Is there a discount for Lakeview residents?",
    a: "Yes! If you live within 1.5 miles of the gym, bring a lease or ID showing your address and you'll qualify for a reduced membership rate."
  },
  {
    q: "Is there parking nearby?",
    a: "Free street parking is available on the East/West streets to the north and south of our facility. Paid parking is also available on Southport Avenue."
  },
  {
    q: "Do you offer personal training?",
    a: "Yes — both one-on-one and small group training options are available. Email us to discuss your goals and get matched with a trainer."
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="lg:sticky lg:top-32 h-fit">
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              FAQ
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-6 leading-tight">
              Common Questions,<br />Honest Answers.
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              We believe in full transparency. Here are the most common things people ask us.
            </p>
            <Link
              href="/#contact"
              className="text-primary font-bold text-lg hover:underline flex items-center gap-2"
            >
              Still have questions? Contact us →
            </Link>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="border-b border-border last:border-0"
              >
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
                >
                  <span className={`text-lg font-bold transition-colors ${openIdx === idx ? 'text-primary' : 'text-text-primary group-hover:text-primary'}`}>
                    {faq.q}
                  </span>
                  <div className={`p-1 rounded-full transition-all ${openIdx === idx ? 'bg-primary text-accent rotate-90' : 'bg-background-secondary text-text-muted'}`}>
                    {openIdx === idx ? <Plus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIdx === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-text-secondary text-lg leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}