"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Wind, Flame, Droplet, ArrowRight } from "lucide-react";

const doshas = [
  {
    name: "Vata",
    icon: Wind,
    element: "Air + Space",
    color: "from-sky-400 to-sky-600",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-200",
    textColor: "text-sky-700",
    characteristics: ["Creative", "Quick-thinking", "Flexible", "Energetic"],
    description:
      "Vata governs movement and communication. When balanced, it promotes creativity and vitality.",
  },
  {
    name: "Pitta",
    icon: Flame,
    element: "Fire + Water",
    color: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
    characteristics: ["Intelligent", "Focused", "Ambitious", "Confident"],
    description:
      "Pitta controls metabolism and transformation. Balance brings sharp intellect and strong digestion.",
  },
  {
    name: "Kapha",
    icon: Droplet,
    element: "Earth + Water",
    color: "from-emerald-400 to-green-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    textColor: "text-emerald-700",
    characteristics: ["Calm", "Loving", "Patient", "Grounded"],
    description:
      "Kapha provides structure and stability. When balanced, it gives strength and immunity.",
  },
];

export default function DoshaSection() {
  return (
    <section className="bg-gradient-to-b from-white to-stone-50 py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-block rounded-full bg-secondary-100 px-4 py-1.5 text-sm font-semibold text-secondary-700">
            Ayurvedic Wisdom
          </span>
          <h2 className="section-title mt-4">
            Discover Your{" "}
            <span className="gradient-text">Unique Constitution</span>
          </h2>
          <p className="section-subtitle">
            In Ayurveda, health is achieved by balancing the three doshas - the
            fundamental energies that govern our physical and mental processes.
          </p>
        </motion.div>

        {/* Doshas Grid */}
        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-3 lg:gap-8">
          {doshas.map((dosha, index) => (
            <motion.div
              key={dosha.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className={`group relative overflow-hidden rounded-2xl border-2 ${dosha.borderColor} ${dosha.bgColor} p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8`}
            >
              {/* Background gradient on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${dosha.color} opacity-0 transition-opacity duration-300 group-hover:opacity-10`}
              />

              {/* Icon */}
              <div
                className={`relative mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${dosha.color} text-white shadow-lg`}
              >
                <dosha.icon size={32} />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-stone-900">{dosha.name}</h3>
              <p className={`mt-1 text-sm font-medium ${dosha.textColor}`}>
                {dosha.element}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
                {dosha.description}
              </p>

              {/* Characteristics */}
              <div className="mt-5 flex flex-wrap gap-2">
                {dosha.characteristics.map((char) => (
                  <span
                    key={char}
                    className={`rounded-full ${dosha.bgColor} ${dosha.textColor} border ${dosha.borderColor} px-3 py-1 text-xs font-medium`}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center sm:mt-16"
        >
          <p className="mb-6 text-base text-stone-600 sm:text-lg">
            Not sure about your dosha type? Take our free assessment to discover
            your unique Ayurvedic constitution.
          </p>
          <Link href="/dosha-quiz" className="btn-gold group">
            Take Free Dosha Quiz
            <ArrowRight
              size={18}
              className="ml-2 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
