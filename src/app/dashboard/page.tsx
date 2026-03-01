"use client";

import Link from "next/link";
import { User, Calendar, ShoppingBag, FileText, ArrowRight } from "lucide-react";

const quickLinks = [
  {
    title: "My Appointments",
    description: "View and manage your consultation bookings",
    icon: Calendar,
    href: "/consultation",
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "My Orders",
    description: "Track your product orders and delivery status",
    icon: ShoppingBag,
    href: "/products",
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Health Profile",
    description: "Update your dosha profile and health information",
    icon: User,
    href: "/dosha-quiz",
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Treatment Plans",
    description: "View your personalized treatment recommendations",
    icon: FileText,
    href: "/treatments",
    color: "bg-amber-50 text-amber-600",
  },
];

export default function DashboardPage() {
  return (
    <section className="min-h-screen bg-stone-50 py-12">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-playfair text-3xl font-bold text-stone-800 sm:text-4xl">
            Welcome Back
          </h1>
          <p className="mt-2 text-stone-600">
            Manage your wellness journey with Shree Hridayam Ayurveda
          </p>
        </div>

        {/* Quick Links Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`mb-4 inline-flex rounded-lg p-3 ${item.color}`}
              >
                <item.icon size={24} />
              </div>
              <h3 className="text-lg font-semibold text-stone-800">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                {item.description}
              </p>
              <div className="mt-4 flex items-center text-sm font-medium text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
                View <ArrowRight size={14} className="ml-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* Coming Soon Notice */}
        <div className="mt-12 rounded-xl border border-primary-200 bg-primary-50 p-8 text-center">
          <h2 className="font-playfair text-2xl font-bold text-primary-800">
            Full Dashboard Coming Soon
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-700">
            We&apos;re building a personalized dashboard with appointment
            tracking, order history, health insights, and more. Stay tuned!
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
