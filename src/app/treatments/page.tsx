"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Leaf,
  HeartPulse,
  Sparkles,
  ShieldCheck,
  Droplets,
  Flame,
  Brain,
  Flower2,
  Clock,
  CheckCircle,
  PhoneCall,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const categories = ["All", "Detox", "Pain Relief", "Skin & Hair", "Metabolic", "Stress"];

const treatments = [
  {
    id: "panchakarma",
    name: "Panchakarma Detox",
    category: "Detox",
    summary: "5-step classical cleanse tailored for your dosha to remove deep toxins and reset digestion.",
    duration: "7-21 days",
    focus: ["Ama removal", "Dosha reset", "Metabolic reboot"],
    icon: <Droplets className="h-5 w-5" />, 
  },
  {
    id: "abhyanga",
    name: "Abhyanga + Swedana",
    category: "Pain Relief",
    summary: "Warm medicated oil massage with steam therapy to improve circulation and relieve stiffness.",
    duration: "60-75 mins",
    focus: ["Joint mobility", "Muscle recovery", "Nervous system calm"],
    icon: <Leaf className="h-5 w-5" />, 
  },
  {
    id: "kizhi",
    name: "Kizhi (Potli Therapy)",
    category: "Pain Relief",
    summary: "Herbal poultice massage for chronic pain, cervical and lumbar spondylosis, and sports recovery.",
    duration: "45-60 mins",
    focus: ["Inflammation down", "Pain relief", "Tissue healing"],
    icon: <ShieldCheck className="h-5 w-5" />, 
  },
  {
    id: "nasya",
    name: "Nasya (Nasal Detox)",
    category: "Detox",
    summary: "Nasal herbal oil therapy to clear sinuses, headaches, brain fog, and support respiratory health.",
    duration: "30 mins",
    focus: ["Sinus relief", "Mental clarity", "Respiratory support"],
    icon: <Brain className="h-5 w-5" />, 
  },
  {
    id: "shirodhara",
    name: "Shirodhara",
    category: "Stress",
    summary: "Steady warm oil pour over the forehead to soothe the nervous system and improve sleep quality.",
    duration: "45-60 mins",
    focus: ["Deep relaxation", "Sleep quality", "Anxiety reduction"],
    icon: <Flower2 className="h-5 w-5" />, 
  },
  {
    id: "skin-glow",
    name: "Skin Glow Program",
    category: "Skin & Hair",
    summary: "Herbal lepas, internal cleansing, and diet protocols for acne, pigmentation, and dull skin.",
    duration: "3-6 weeks",
    focus: ["Acne control", "Even tone", "Hormonal balance"],
    icon: <Sparkles className="h-5 w-5" />, 
  },
  {
    id: "hair",
    name: "Hair Revive Protocol",
    category: "Skin & Hair",
    summary: "Targeted scalp therapies, nasya, and nutrition for hair fall, dandruff, and premature greying.",
    duration: "4-8 weeks",
    focus: ["Hair strength", "Scalp health", "Stress balance"],
    icon: <HeartPulse className="h-5 w-5" />, 
  },
  {
    id: "metabolic",
    name: "Metabolic Reset",
    category: "Metabolic",
    summary: "Gut repair, agni rekindling, and dosha balancing for PCOS, thyroid, and weight management.",
    duration: "6-12 weeks",
    focus: ["Hormonal balance", "Stable energy", "Healthy weight"],
    icon: <Flame className="h-5 w-5" />, 
  },
];

const steps = [
  {
    title: "01. Dosha-Led Assessment",
    detail: "Full health history, pulse/tongue analysis, lifestyle mapping, and goal setting for your constitution.",
  },
  {
    title: "02. Personalized Plan",
    detail: "Treatment mix (therapies + herbs), daily routines, nutrition, and mind-body practices tailored to you.",
  },
  {
    title: "03. Active Therapy Block",
    detail: "On-ground or at-home sessions with weekly check-ins and adjustments based on your response.",
  },
  {
    title: "04. Integration & Follow-up",
    detail: "Stabilize gains with maintenance plan, progression reviews, and seasonal tune-ups.",
  },
];

const faqs = [
  {
    q: "How do you decide which treatment I need?",
    a: "We start with a dosha-focused assessment and your goals, then build a plan that may combine therapies, herbs, and nutrition. No two protocols are the same.",
  },
  {
    q: "Are treatments safe for chronic conditions?",
    a: "Yes—plans are customized around your medical history, medications, and lab markers. We collaborate with your physicians when needed.",
  },
  {
    q: "Can I do online-only programs?",
    a: "Certain protocols like metabolic reset and stress recovery can be delivered remotely with video guidance and follow-ups.",
  },
  {
    q: "How soon will I see results?",
    a: "Acute relief (pain, sleep) often appears in 2-4 sessions. Metabolic and skin programs typically show sustained changes in 4-8 weeks.",
  },
];

export default function TreatmentsPage() {
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (category === "All") return treatments;
    return treatments.filter((t) => t.category === category);
  }, [category]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0">
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-primary-700 opacity-40 blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-secondary-500 opacity-25 blur-3xl" />
        </div>
        <div className="container-custom relative">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-100">
              Treatments · Launching Jan 2027
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Clinical Ayurveda, Tailored for You
            </h1>
            <p className="mt-6 text-lg text-primary-100 sm:text-xl">
              Evidence-aligned Ayurvedic therapies for detox, pain, skin, metabolic balance, and stress recovery—built
              around your dosha, lifestyle, and goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-primary-100">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                <ShieldCheck className="h-4 w-4" />
                Doctor-led protocols
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                <Clock className="h-4 w-4" />
                Same-week starts
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                <CheckCircle className="h-4 w-4" />
                Early access pricing (2027)
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/consultation" className="btn-white inline-flex items-center">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/dosha-quiz" className="btn-outline-white">
                Take Dosha Quiz
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  category === cat
                    ? "bg-primary-600 text-white shadow-md"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-primary-300 hover:bg-primary-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center gap-2 text-primary-600">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-50 text-primary-700">
                    {t.icon}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wide">{t.category}</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-stone-900">{t.name}</h3>
                <p className="mt-2 text-sm text-stone-600">{t.summary}</p>
                <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-primary-700">
                  <Clock className="h-4 w-4" /> {t.duration}
                </div>
                <div className="mt-4 space-y-2 text-sm text-stone-700">
                  {t.focus.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary-600" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between text-sm font-semibold text-primary-700">
                  <span>Available on-site & online</span>
                  <Link href="/consultation" className="inline-flex items-center gap-1 text-primary-700 hover:text-primary-800">
                    Book
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">How Your Plan Comes Together</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Blending classical Ayurveda with modern tracking so you feel change quickly and safely.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-semibold text-primary-700">{step.title}</p>
                <p className="mt-3 text-sm text-stone-700">{step.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">Questions, Answered</h2>
            <p className="section-subtitle mx-auto max-w-2xl">Everything you need to know before starting.</p>
          </motion.div>

          <div className="mt-10 max-w-3xl space-y-4 mx-auto">
            {faqs.map((faq, index) => (
              <motion.details
                key={faq.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group rounded-xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow-md"
              >
                <summary className="flex cursor-pointer items-center justify-between font-semibold text-stone-900 hover:text-primary-700">
                  {faq.q}
                  <span className="text-primary-600 transition-transform group-open:rotate-180">▼</span>
                </summary>
                <p className="mt-3 text-sm text-stone-700">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-16 sm:py-20">
        <div className="container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to begin a protocol?</h2>
            <p className="mt-4 text-primary-100">Book your consult or chat with our team to pick the right treatment track.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
              <Link href="/consultation" className="btn-white inline-flex items-center justify-center">
                Book Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <a href="tel:+918874592420" className="btn-outline-white inline-flex items-center justify-center gap-2">
                <PhoneCall className="h-4 w-4" />
                Call +91 88745 92420
              </a>
              <a
                href="mailto:shreehridayam@gmail.com"
                className="btn-outline-white inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
