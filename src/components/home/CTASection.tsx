"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Calendar, MessageCircle } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary-50 via-white to-primary-50 py-16 sm:py-20 lg:py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-primary-100 opacity-50 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-secondary-100 opacity-50 blur-3xl" />
      </div>

      <div className="container-custom relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
            Early Access · Launching Jan 2027
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Be Part of Our {""}
            <span className="gradient-text">Founding Cohort</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base text-stone-600 sm:text-lg">
            Join us as we open doors in January 2027. Get priority consultations,
            early product drops, and direct access to our founding practitioner
            team.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/consultation" className="btn-primary w-full sm:w-auto">
              <Calendar size={18} className="mr-2" />
              Join Early Access
            </Link>
            <a
              href="tel:+918874592420"
              className="btn-secondary w-full sm:w-auto"
            >
              <Phone size={18} className="mr-2" />
              Call the Founders
            </a>
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-stone-200 bg-white px-6 py-3 text-sm font-semibold text-stone-700 transition-all hover:border-primary-300 hover:bg-primary-50 sm:w-auto"
            >
              <MessageCircle size={18} />
              Chat with Us
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <div className="flex items-center gap-2 text-stone-500">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </div>
              <span className="text-sm font-medium">Free Consultation</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </div>
              <span className="text-sm font-medium">Certified Doctors</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </div>
              <span className="text-sm font-medium">100% Natural</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                ✓
              </div>
              <span className="text-sm font-medium">Secure Payments</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
