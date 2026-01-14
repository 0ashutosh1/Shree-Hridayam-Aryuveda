"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star, Shield, Award } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary-100 opacity-50 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary-100 opacity-50 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute right-1/4 top-1/4 h-64 w-64 rounded-full bg-primary-200 opacity-30 blur-3xl" />
      </div>

      {/* Decorative leaves pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="leaves" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M10 0C10 5.5 5.5 10 0 10C5.5 10 10 14.5 10 20C10 14.5 14.5 10 20 10C14.5 10 10 5.5 10 0Z" fill="currentColor" className="text-primary-600"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#leaves)"/>
        </svg>
      </div>

      <div className="container-custom relative flex min-h-[100svh] items-center py-20 sm:py-24 lg:py-32">
        <div className="grid w-full gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary-100 px-4 py-2 text-sm font-medium text-primary-700 lg:justify-start"
            >
              <Shield size={16} />
              <span>Startup Launch · Jan 2027</span>
            </motion.div>

            {/* Heading */}
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-stone-900 xs:text-5xl sm:text-6xl lg:text-5xl xl:text-6xl 2xl:text-7xl">
              Building the
              <span className="block gradient-text">Next-Gen Ayurveda</span>
              Experience
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg lg:mx-0 lg:text-xl">
              We are a fresh Ayurveda startup launching in January 2027. Join our
              founding community for personalized care, modern digital touchpoints,
              and trusted classical treatments designed for everyday life.
            </p>

            {/* Trust Indicators */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <div className="flex items-center gap-2">
                <Award size={16} className="text-primary-600" />
                <span className="text-sm font-medium text-stone-600">Founding cohort forming now</span>
              </div>
              <div className="hidden h-4 w-px bg-stone-300 sm:block" />
              <div className="flex items-center gap-1">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} size={16} className="fill-secondary-400 text-secondary-400" />
                ))}
                <span className="ml-2 text-sm font-medium text-stone-600">Early adopters approved</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <Link href="/consultation" className="btn-primary w-full sm:w-auto">
                Join Early Access
                <ArrowRight size={18} className="ml-2" />
              </Link>
              <button className="group flex w-full items-center justify-center gap-3 rounded-full border-2 border-stone-200 bg-white px-6 py-3 font-semibold text-stone-700 transition-all hover:border-primary-300 hover:bg-primary-50 sm:w-auto">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white transition-transform group-hover:scale-110">
                  <Play size={16} className="ml-0.5" />
                </div>
                Watch Our Vision
              </button>
            </div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative h-[300px] w-[300px] overflow-hidden rounded-full bg-gradient-to-br from-primary-200 to-secondary-200 xs:h-[350px] xs:w-[350px] sm:h-[400px] sm:w-[400px] lg:h-[450px] lg:w-[450px] xl:h-[500px] xl:w-[500px]">
                {/* Placeholder for hero image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-32 w-32 rounded-full bg-primary-300/50 sm:h-40 sm:w-40" />
                    <p className="mt-4 text-sm text-primary-700">Hero Image Placeholder</p>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -left-4 top-8 sm:-left-8 sm:top-12"
              >
                <div className="glass-card flex items-center gap-3 !p-3 sm:!p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 sm:h-12 sm:w-12">
                    <span className="text-lg sm:text-xl">🌿</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500 sm:text-sm">Organic Herbs</p>
                    <p className="text-sm font-bold text-stone-900 sm:text-base">50+ Varieties</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="absolute -right-4 bottom-20 sm:-right-8 sm:bottom-24"
              >
                <div className="glass-card flex items-center gap-3 !p-3 sm:!p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary-100 sm:h-12 sm:w-12">
                    <span className="text-lg sm:text-xl">👨‍⚕️</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500 sm:text-sm">Founder-led Care</p>
                    <p className="text-sm font-bold text-stone-900 sm:text-base">Launching Jan 2027</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 sm:-bottom-6"
              >
                <div className="glass-card flex items-center gap-3 !p-3 sm:!p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 sm:h-12 sm:w-12">
                    <span className="text-lg sm:text-xl">✨</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-stone-500 sm:text-sm">Beta Satisfaction</p>
                    <p className="text-sm font-bold text-stone-900 sm:text-base">94% Happy</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative rings */}
              <div className="absolute inset-0 animate-pulse-slow rounded-full border-2 border-dashed border-primary-200" />
              <div className="absolute -inset-4 animate-pulse-slow rounded-full border border-secondary-100" style={{ animationDelay: "1s" }} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="text-xs font-medium text-stone-400">Scroll to explore</span>
        <div className="h-12 w-6 rounded-full border-2 border-stone-300 p-1">
          <motion.div
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-2 w-2 rounded-full bg-primary-500"
          />
        </div>
      </motion.div>
    </section>
  );
}
