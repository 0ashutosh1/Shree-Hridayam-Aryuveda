"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Clock, Star } from "lucide-react";

const treatments = [
  {
    title: "Abhyanga",
    subtitle: "Full Body Oil Massage",
    duration: "60-90 min",
    rating: 4.9,
    description:
      "Traditional synchronized massage using warm medicated oils to nourish the body and calm the mind.",
    benefits: ["Improves circulation", "Reduces stress", "Nourishes skin"],
    image: "/treatments/abhyanga.jpg",
  },
  {
    title: "Shirodhara",
    subtitle: "Third Eye Treatment",
    duration: "45-60 min",
    rating: 5.0,
    description:
      "Continuous stream of warm oil poured on the forehead for deep relaxation and mental clarity.",
    benefits: ["Calms anxiety", "Improves sleep", "Enhances focus"],
    image: "/treatments/shirodhara.jpg",
  },
  {
    title: "Panchakarma",
    subtitle: "Complete Detox Program",
    duration: "7-21 days",
    rating: 4.8,
    description:
      "Comprehensive cleansing program to eliminate toxins and restore balance to body and mind.",
    benefits: ["Deep detox", "Boosts immunity", "Rejuvenates body"],
    image: "/treatments/panchakarma.jpg",
  },
  {
    title: "Nasya",
    subtitle: "Nasal Therapy",
    duration: "30-45 min",
    rating: 4.7,
    description:
      "Administration of herbal oils through the nasal passage to clear sinuses and enhance mental clarity.",
    benefits: ["Clears sinuses", "Relieves headaches", "Improves breathing"],
    image: "/treatments/nasya.jpg",
  },
];

export default function TreatmentsSection() {
  return (
    <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 sm:flex-row"
        >
          <div className="text-center sm:text-left">
            <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
              Popular Treatments
            </span>
            <h2 className="section-title mt-4">
              Signature <span className="gradient-text">Therapies</span>
            </h2>
          </div>
          <Link
            href="/treatments"
            className="btn-secondary hidden sm:inline-flex"
          >
            View All Treatments
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </motion.div>

        {/* Treatments Grid */}
        <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary-100 to-secondary-100">
                <div className="flex h-full items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-primary-200/50" />
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-primary-900/60 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-primary-700">
                    Learn More
                  </span>
                </div>
                {/* Rating Badge */}
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-sm font-semibold backdrop-blur-sm">
                  <Star size={14} className="fill-secondary-400 text-secondary-400" />
                  {treatment.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-stone-900">
                    {treatment.title}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-stone-500">
                    <Clock size={12} />
                    {treatment.duration}
                  </div>
                </div>
                <p className="mt-1 text-sm font-medium text-primary-600">
                  {treatment.subtitle}
                </p>
                <p className="mt-3 text-sm text-stone-600 line-clamp-2">
                  {treatment.description}
                </p>

                {/* Benefits */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {treatment.benefits.map((benefit) => (
                    <span
                      key={benefit}
                      className="rounded-full bg-stone-100 px-2.5 py-1 text-xs text-stone-600"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/treatments" className="btn-secondary">
            View All Treatments
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
