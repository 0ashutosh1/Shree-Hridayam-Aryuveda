"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Connect with our <span className="text-secondary-400">Founding Team</span>
            </h1>
            <p className="mt-4 text-lg text-primary-200">
              We&apos;re launching in January 2027. Share what you need, join the early
              access list, or partner with us during our pilot phase.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 lg:col-span-1"
            >
              <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">
                Contact Information
              </h2>
              <p className="text-stone-600">
                We respond within one business day while we prepare for launch. Early
                supporters and partners hear from a founder directly.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4 rounded-xl bg-primary-50 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-600 text-white">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">Visit Us</h3>
                    <p className="mt-1 text-sm text-stone-600">
                      Studio Office, Nanak Nagar Pachpedia Road,
                      <br />
                      Khirighat, Basti 272002, Uttar Pradesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-secondary-50 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary-500 text-white">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">Call Us</h3>
                    <p className="mt-1 text-sm text-stone-600">
                      <a href="tel:+918874592420" className="hover:text-primary-600">
                        +91 88745 92420
                      </a>
                      <br />
                      <a href="tel:+918874592420" className="hover:text-primary-600">
                        +91 88745 92420 (Founder line)
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-green-50 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">Email Us</h3>
                    <p className="mt-1 text-sm text-stone-600">
                      <a
                        href="mailto:shreehridayam@gmail.com"
                        className="hover:text-primary-600"
                      >
                        shreehridayam@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl bg-stone-100 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-stone-700 text-white">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">Working Hours</h3>
                    <p className="mt-1 text-sm text-stone-600">
                      Mon - Sat: 9:00 AM - 7:00 PM
                      <br />
                      Sunday: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="rounded-2xl border border-stone-100 bg-white p-6 shadow-xl sm:p-8 lg:p-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-stone-900 sm:text-2xl">
                      Send us a Message
                    </h2>
                    <p className="text-sm text-stone-500">
                      Fill out the form and we&apos;ll get back to you soon.
                    </p>
                  </div>
                </div>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center rounded-xl bg-green-50 py-12 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-stone-900">
                      Message Sent!
                    </h3>
                    <p className="mt-2 text-stone-600">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium text-stone-700"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-stone-900 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-1.5 block text-sm font-medium text-stone-700"
                        >
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-stone-900 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-stone-700"
                        >
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-stone-900 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="+91 88745 92420"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="subject"
                          className="mb-1.5 block text-sm font-medium text-stone-700"
                        >
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full rounded-xl border border-stone-200 px-4 py-3 text-stone-900 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        >
                          <option value="">Select a subject</option>
                          <option value="consultation">Consultation Inquiry</option>
                          <option value="treatment">Treatment Information</option>
                          <option value="products">Product Query</option>
                          <option value="appointment">Appointment Booking</option>
                          <option value="feedback">Feedback</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-1.5 block text-sm font-medium text-stone-700"
                      >
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full resize-none rounded-xl border border-stone-200 px-4 py-3 text-stone-900 transition-all focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <svg
                            className="mr-2 h-5 w-5 animate-spin"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send size={18} className="ml-2" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-stone-100">
        <div className="container-custom py-8">
          <div className="overflow-hidden rounded-2xl bg-stone-300 h-[400px] flex items-center justify-center">
            <p className="text-stone-500">Google Maps Integration Placeholder</p>
          </div>
        </div>
      </section>
    </>
  );
}
