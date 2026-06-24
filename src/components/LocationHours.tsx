import { MapPin, Phone, Mail, Clock, Car } from "lucide-react";
import Link from "next/link";
import InquiryForm from "./InquiryForm";

export default function LocationHours() {
  return (
    <section id="contact" className="py-24 bg-background-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              FIND US
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-text-primary mb-12">
              Come Train With Us<br />in Lakeview, Chicago.
            </h2>

            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-text-secondary">3413 N Southport, Chicago, IL 60657</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <p className="text-text-secondary">773-244-2000</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email</h4>
                  <p className="text-text-secondary">info@southportfitness.com</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-card shadow-sm border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 bg-accent/20 text-primary rounded-full flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <h4 className="font-bold text-xl">Hours of Operation</h4>
                </div>
                
                <p className="font-bold text-primary text-lg mb-6">Open 24 Hours — 7 Days a Week</p>
                
                <div className="bg-accent/10 border-l-4 border-accent p-4 rounded-r-lg mb-6">
                  <p className="font-bold text-primary mb-1 uppercase text-xs tracking-wider">Staff On-Site:</p>
                  <p className="text-text-primary font-medium">Monday, Tuesday & Thursday: 4pm – 8pm</p>
                </div>

                <p className="text-text-secondary text-sm italic">
                  Visit during staffed hours for your free first workout, access card pickup, and membership sign-up.
                </p>
              </div>

              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <Car size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Parking</h4>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    Free street parking available on East/West streets north and south of the facility. Paid parking on Southport Avenue.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <Link
                href="https://maps.google.com/?q=3413+N+Southport+Chicago+IL+60657"
                target="_blank"
                className="inline-block border-2 border-primary text-primary px-8 py-3.5 rounded-full font-bold text-lg hover:bg-primary hover:text-accent transition-all duration-300"
              >
                Get Directions →
              </Link>
            </div>
          </div>

          <div className="space-y-8 lg:sticky lg:top-32">
            <div className="h-[400px] w-full bg-white rounded-card overflow-hidden shadow-xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2967.6328331336444!2d-87.66597982342084!3d41.94371076131346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fd24e666a7f91%3A0xc3f6050b5514f762!2s3413%20N%20Southport%20Ave%2C%20Chicago%2C%20IL%2060657!5e0!3m2!1sen!2sus!4v1715632456789!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}