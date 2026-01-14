"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  CheckCircle,
  Award,
  Users,
  Heart,
  Leaf,
  Target,
  ArrowRight,
} from "lucide-react";

const milestones = [
  { year: "Jan 2027", title: "Launch", desc: "Opening with our founding cohort and pilot clinics" },
  { year: "Q1 2027", title: "Pilot Outcomes", desc: "Measuring results with the first 150 members" },
  { year: "Q2 2027", title: "Product Release", desc: "Launching the hybrid care app and remote guidance" },
  { year: "Q3 2027", title: "Partners", desc: "Growing to 5 partner clinics across key cities" },
  { year: "2028", title: "Scale", desc: "Expanding nationwide with community-led programs" },
];

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "Every early member receives founder-led attention and personalized follow-ups.",
  },
  {
    icon: Leaf,
    title: "Transparency",
    desc: "Clear sourcing, plain-language plans, and honest expectations from day one.",
  },
  {
    icon: Target,
    title: "Holistic Approach",
    desc: "Care blends classical protocols, lifestyle design, and digital guidance.",
  },
  {
    icon: Award,
    title: "Evidence & Integrity",
    desc: "We track outcomes and refine programs with clinician and member feedback.",
  },
];

const team = [
  {
    name: "Aarav Gupta",
    title: "Co-founder & Lead Vaidya",
    exp: "12+ years",
    specialization: "Panchakarma & Lifestyle Disorders",
  },
  {
    name: "Dr. Meera Nair",
    title: "Clinical Lead",
    exp: "9+ years",
    specialization: "Women's Health & Hormonal Balance",
  },
  {
    name: "Rohan Pillai",
    title: "Product & Partnerships",
    exp: "8+ years",
    specialization: "Digital Health & Partner Clinics",
  },
  {
    name: "Lakshmi Iyer",
    title: "Member Experience",
    exp: "7+ years",
    specialization: "Coaching & Community",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-20 sm:py-24 lg:py-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 top-0 h-80 w-80 rounded-full bg-primary-700 opacity-50 blur-3xl" />
          <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-secondary-500 opacity-20 blur-3xl" />
        </div>

        <div className="container-custom relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-200">
              Our Story
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Rooted in Ancient Wisdom,
              <span className="block text-secondary-400">Growing for Tomorrow</span>
            </h1>
            <p className="mt-6 text-lg text-primary-200 sm:text-xl">
              We are a modern Ayurveda startup preparing to launch in January 2027.
              Our focus is to blend classical care with technology so every member
              receives timely, transparent, and compassionate guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-primary-50 p-8 sm:p-10"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary-600 text-white">
                <Target size={28} />
              </div>
              <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                Our Mission
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Launch a trustworthy, tech-enabled Ayurveda experience that keeps care
                human-first while making guidance, products, and follow-ups simple to
                access starting January 2027.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-secondary-50 p-8 sm:p-10"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-secondary-500 text-white">
                <Award size={28} />
              </div>
              <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                Our Vision
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Build the most trusted hybrid Ayurveda brand for this decade—rooted in
                tradition, powered by data, and nurtured by community feedback.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">
              Our <span className="gradient-text">Journey</span>
            </h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              From idea to launch, with every milestone co-built with our early members ahead of January 2027
            </p>
          </motion.div>

          <div className="relative mt-12 sm:mt-16">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 h-full w-0.5 bg-primary-200 sm:left-1/2 sm:-translate-x-1/2" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-8 flex items-center ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8">
                  <div
                    className={`rounded-xl bg-white p-6 shadow-lg ${
                      index % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"
                    } max-w-md`}
                  >
                    <span className="text-2xl font-bold text-primary-600">
                      {milestone.year}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-stone-900">
                      {milestone.title}
                    </h3>
                  </div>
                </div>
                {/* Dot */}
                <div className="absolute left-4 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-primary-600 sm:left-1/2 sm:-translate-x-1/2">
                  <CheckCircle size={14} className="text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">
              Our Core <span className="gradient-text">Values</span>
            </h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              The principles guiding our 2027 launch and beyond
            </p>
          </motion.div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-stone-100 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-100 text-primary-600 transition-all group-hover:bg-primary-600 group-hover:text-white">
                  <value.icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-stone-900">{value.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">
              Meet Our <span className="gradient-text">Experts</span>
            </h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              A lean, multidisciplinary founding team focused on human-first care
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg"
              >
                {/* Avatar */}
                <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                  <div className="h-32 w-32 rounded-full bg-primary-200/50 flex items-center justify-center text-4xl font-bold text-primary-600">
                    {member.name.charAt(0)}
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-bold text-stone-900">{member.name}</h3>
                  <p className="text-sm text-primary-600">{member.title}</p>
                  <div className="mt-3 flex items-center justify-center gap-2 text-xs text-stone-500">
                    <Users size={14} />
                    <span>{member.exp} Experience</span>
                  </div>
                  <p className="mt-2 text-xs text-stone-500">
                    {member.specialization}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-900 py-16 sm:py-20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to Start Your Healing Journey?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-200">
              Book a free consultation with our expert Ayurvedic doctors today.
            </p>
            <Link href="/consultation" className="btn-gold mt-8 inline-flex">
              Book Free Consultation
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
