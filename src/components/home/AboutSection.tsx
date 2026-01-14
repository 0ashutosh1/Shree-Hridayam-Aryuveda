"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, ArrowRight, Play } from "lucide-react";

const features = [
  "Launching January 2027 with a founding cohort of members",
  "Certified Ayurveda practitioners paired with digital care tools",
  "Personalized dosha-led plans and habit coaching",
  "Clean, small-batch herbal blends from trusted partners",
  "Blending classical protocols with modern monitoring",
  "Transparent, research-backed outcomes from day one",
];

export default function AboutSection() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-primary-100 to-secondary-100 sm:rounded-3xl">
                <div className="flex h-full items-center justify-center">
                  <div className="text-center p-8">
                    <div className="mx-auto h-32 w-32 rounded-full bg-primary-200/50 sm:h-40 sm:w-40" />
                    <p className="mt-4 text-sm text-primary-700">About Image Placeholder</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-2xl bg-secondary-100 sm:-bottom-8 sm:-right-8 sm:h-48 sm:w-48 sm:rounded-3xl -z-10" />
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-primary-100 sm:-top-8 sm:-left-8 sm:h-32 sm:w-32 -z-10" />

              {/* Experience Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -right-4 top-8 sm:-right-8 sm:top-12"
              >
                <div className="rounded-2xl bg-primary-600 p-4 text-center text-white shadow-xl sm:p-6">
                  <span className="block text-3xl font-bold sm:text-4xl">2027</span>
                  <span className="mt-1 block text-xs font-medium sm:text-sm">
                    Launching
                    <br />
                    January
                  </span>
                </div>
              </motion.div>

              {/* Play Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-8 left-8 flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-lg transition-all hover:shadow-xl sm:bottom-12 sm:left-12 sm:px-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white sm:h-12 sm:w-12">
                  <Play size={18} className="ml-0.5" />
                </div>
                <span className="text-sm font-semibold text-stone-700 sm:text-base">
                  Our Journey
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <span className="inline-block w-fit rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
              About Us
            </span>

            <h2 className="section-title mt-4">
                A New Ayurveda Startup{" "}
              <span className="gradient-text">Launching Jan 2027</span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-stone-600 sm:text-lg">
              We are building <strong className="text-stone-900">Shree Hridayam Ayurveda</strong> as a modern, tech-enabled
              Ayurveda experience for today&apos;s lifestyles. Our focus: accessible guidance,
              transparent ingredients, and empathetic care from real practitioners.
            </p>

            <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
              As a startup opening doors in January 2027, we are inviting a founding cohort
              to shape our care model, test our digital tools, and co-create the safest,
              most supportive path to balanced living.
            </p>

            {/* Features List */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                  <span className="text-sm text-stone-700 sm:text-base">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/about" className="btn-primary">
                Discover Our Story
                <ArrowRight size={18} className="ml-2" />
              </Link>
              <Link href="/consultation" className="btn-secondary">
                Meet Our Experts
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
