"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      type: "membership_inquiry"
    };

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" }
      });
      
      if (res.ok) setStatus("success");
      else setStatus("error");
    } catch (err) {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="bg-secondary/10 border border-secondary p-8 rounded-card text-center">
        <h3 className="text-2xl font-bold text-primary mb-2">Thank You!</h3>
        <p className="text-text-secondary">Your inquiry has been sent. We&apos;ll get back to you during staffed hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-card shadow-lg border border-border">
      <h3 className="text-2xl font-bold mb-6">Send an Inquiry</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-text-primary mb-1">Full Name</label>
          <input
            required
            name="name"
            type="text"
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="John Doe"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-text-primary mb-1">Email</label>
            <input
              required
              name="email"
              type="email"
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-text-primary mb-1">Phone Number</label>
            <input
              required
              name="phone"
              type="tel"
              className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              placeholder="(773) 000-0000"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-bold text-text-primary mb-1">How can we help?</label>
          <textarea
            required
            name="message"
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            placeholder="I'm interested in the free first workout and membership options..."
          ></textarea>
        </div>
        
        <button
          disabled={status === "loading"}
          type="submit"
          className="w-full bg-primary text-accent py-4 rounded-full font-extrabold text-lg flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50"
        >
          {status === "loading" ? "Sending..." : (
            <>
              Send Inquiry <Send size={20} />
            </>
          )}
        </button>
      </div>
      
      {status === "error" && (
        <p className="mt-4 text-red-600 text-center font-bold">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}