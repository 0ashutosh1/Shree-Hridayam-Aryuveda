"use client";

import { motion } from "framer-motion";
import { Users, Award, Clock, MapPin } from "lucide-react";

const stats = [
  {
    icon: Clock,
    value: "Jan 2027",
    label: "Launch Month",
    description: "Founding cohort begins",
  },
  {
    icon: Users,
    value: "150+",
    label: "Early Members",
    description: "Waitlist & pilot signups",
  },
  {
    icon: MapPin,
    value: "2",
    label: "Pilot Clinics",
    description: "Basti & NCR partners",
  },
  {
    icon: Award,
    value: "100%",
    label: "Authentic Formulas",
    description: "Classical, practitioner-led",
  },
];

export default function StatsSection() {
  return (
    <section className="relative -mt-8 z-10 sm:-mt-12">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-white p-6 shadow-xl sm:rounded-3xl sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-all group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white sm:h-14 sm:w-14 sm:rounded-2xl">
                  <stat.icon size={24} />
                </div>
                <p className="text-2xl font-bold text-stone-900 sm:text-3xl lg:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-stone-700 sm:text-base">
                  {stat.label}
                </p>
                <p className="text-xs text-stone-500 sm:text-sm">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
