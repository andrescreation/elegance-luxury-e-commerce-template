"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-24 md:py-32 bg-secondary/50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative">
        <div className="max-w-2xl mx-auto text-center">
          <div className="space-y-6 mb-10">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
              Newsletter
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight">
              Stay
              <span className="italic text-accent"> Informed</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Subscribe to receive early access to our new collections, 
              exclusive events, and inspirations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your email address"
                required
                className="w-full h-14 px-6 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors duration-300 text-base"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 h-14 text-sm tracking-[0.2em] uppercase hover:bg-primary/90 transition-all duration-300 min-w-[180px]"
            >
              {submitted ? (
                <>
                  Subscribed
                  <Check className="w-4 h-4" />
                </>
              ) : (
                <>
                  Subscribe
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </form>

          {submitted && (
            <p className="text-sm text-accent mt-4" role="status">
              Thank you for subscribing to the Maison Élégance private list.
            </p>
          )}

          <p className="text-sm text-muted-foreground mt-6">
            By subscribing, you agree to our{" "}
            <a href="#contact" className="underline hover:text-accent transition-colors duration-300">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
