"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Ishita Verma",
    location: "Bengaluru",
    image: "/testimonials/ishita.jpg",
    rating: 5,
    treatment: "Founding Cohort Pilot",
    text: "Joined the January 2027 pilot and loved how the team blended classical advice with app-based tracking. Felt heard, supported, and never pushed into anything.",
  },
  {
    id: 2,
    name: "Manoj Pillai",
    location: "NCR",
    image: "/testimonials/manoj.jpg",
    rating: 4,
    treatment: "Stress & Sleep",
    text: "Early access sessions were concise and practical. Small-batch oils plus weekly check-ins made the routine easy to follow during busy workweeks.",
  },
  {
    id: 3,
    name: "Sara Thomas",
    location: "Kochi",
    image: "/testimonials/sara.jpg",
    rating: 5,
    treatment: "Dosha Onboarding",
    text: "App onboarding was simple, and the practitioner clarified every recommendation. Excited to see the full platform go live at launch.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-200">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Stories of <span className="text-secondary-400">Healing</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-primary-200 sm:text-lg">
            Hear from our patients who have experienced the transformative power
            of authentic Ayurvedic healing.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative mt-12 sm:mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-4xl"
            >
              <div className="relative rounded-2xl bg-white/10 p-6 backdrop-blur-lg sm:rounded-3xl sm:p-8 lg:p-12">
                {/* Quote Icon */}
                <Quote className="absolute -top-4 left-6 h-8 w-8 text-secondary-400 sm:-top-6 sm:left-8 sm:h-12 sm:w-12" />

                {/* Content */}
                <div className="text-center">
                  {/* Rating */}
                  <div className="mb-4 flex justify-center gap-1">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-secondary-400 text-secondary-400"
                      />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-base leading-relaxed text-white sm:text-lg lg:text-xl">
                    &ldquo;{testimonials[current].text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="mt-6 sm:mt-8">
                    <div className="mx-auto h-16 w-16 overflow-hidden rounded-full bg-primary-700 sm:h-20 sm:w-20">
                      <div className="flex h-full items-center justify-center text-2xl font-bold text-white">
                        {testimonials[current].name.charAt(0)}
                      </div>
                    </div>
                    <h4 className="mt-4 text-lg font-bold text-white sm:text-xl">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-sm text-primary-300">
                      {testimonials[current].location}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-secondary-500/20 px-3 py-1 text-xs font-medium text-secondary-300">
                      {testimonials[current].treatment}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-primary-900"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === current
                      ? "w-8 bg-secondary-400"
                      : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/20 text-white transition-all hover:border-white hover:bg-white hover:text-primary-900"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
