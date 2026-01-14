"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Leaf,
  Heart,
  Sun,
  Moon,
  Droplets,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Panchakarma",
    description:
      "Complete body detoxification through five purification therapies that cleanse toxins and restore balance.",
    color: "from-primary-500 to-primary-600",
    bgColor: "bg-primary-50",
    iconColor: "text-primary-600",
    href: "/treatments/panchakarma",
  },
  {
    icon: Leaf,
    title: "Herbal Medicine",
    description:
      "Authentic Ayurvedic formulations crafted from rare herbs for natural healing without side effects.",
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
    href: "/treatments/herbal",
  },
  {
    icon: Heart,
    title: "Wellness Programs",
    description:
      "Customized health programs combining diet, lifestyle, yoga, and Ayurvedic treatments.",
    color: "from-rose-500 to-rose-600",
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600",
    href: "/treatments/wellness",
  },
  {
    icon: Sun,
    title: "Yoga & Meditation",
    description:
      "Expert-guided sessions to enhance mental clarity, physical flexibility, and spiritual growth.",
    color: "from-secondary-500 to-secondary-600",
    bgColor: "bg-secondary-50",
    iconColor: "text-secondary-600",
    href: "/treatments/yoga",
  },
  {
    icon: Moon,
    title: "Stress Management",
    description:
      "Specialized therapies and techniques to relieve stress, anxiety, and promote mental wellness.",
    color: "from-indigo-500 to-indigo-600",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    href: "/treatments/stress",
  },
  {
    icon: Droplets,
    title: "Beauty & Skin Care",
    description:
      "Natural beauty treatments using herbal preparations for radiant skin and healthy hair.",
    color: "from-pink-500 to-pink-600",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
    href: "/treatments/beauty",
  },
];

export default function ServicesSection() {
  return (
    <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
            Our Services
          </span>
          <h2 className="section-title mt-4">
            Holistic Healing for{" "}
            <span className="gradient-text">Mind, Body & Soul</span>
          </h2>
          <p className="section-subtitle">
            Discover our comprehensive range of Ayurvedic treatments and wellness
            services designed to restore your natural balance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-8"
              >
                <div
                  className={`${service.bgColor} mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-transform group-hover:scale-110 sm:h-16 sm:w-16`}
                >
                  <service.icon className={`h-7 w-7 ${service.iconColor} sm:h-8 sm:w-8`} />
                </div>
                <h3 className="text-lg font-bold text-stone-900 sm:text-xl">
                  {service.title}
                </h3>
                <p className="mt-3 flex-grow text-sm leading-relaxed text-stone-600 sm:text-base">
                  {service.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary-600 transition-colors group-hover:text-primary-700">
                  Learn More
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center sm:mt-12"
        >
          <Link href="/treatments" className="btn-secondary">
            View All Treatments
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
