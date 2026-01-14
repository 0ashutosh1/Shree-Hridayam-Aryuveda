"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Users,
  CheckCircle,
  ArrowRight,
  Calendar,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";

const consultationTypes = [
  {
    id: "initial",
    name: "Initial Consultation",
    duration: "60 minutes",
    price: "₹1,500",
    description: "Comprehensive health assessment, dosha analysis, and personalized care plan.",
    includes: [
      "Full health history review",
      "Pulse & tongue diagnosis",
      "Dosha constitution assessment",
      "Personalized wellness plan",
      "Dietary recommendations",
    ],
  },
  {
    id: "follow-up",
    name: "Follow-up Consultation",
    duration: "30 minutes",
    price: "₹800",
    description: "Progress check-in and plan adjustments based on your experience.",
    includes: [
      "Review of previous plan",
      "Progress assessment",
      "Adjusted recommendations",
      "Answer health questions",
    ],
  },
  {
    id: "online",
    name: "Online Video Consultation",
    duration: "45 minutes",
    price: "₹1,200",
    description: "Remote consultation via secure video call from your home.",
    includes: [
      "Full health assessment",
      "Dosha analysis",
      "Customized remedies list",
      "Follow-up email summary",
    ],
  },
];

const practitioners = [
  {
    name: "Dr. Aarav Gupta",
    title: "Co-founder & Lead Vaidya",
    experience: "12+ years",
    specialization: "Panchakarma & Lifestyle Disorders",
    availability: "Mon, Wed, Fri - 10 AM to 6 PM",
    bio: "Trained in classical Ayurveda with expertise in detoxification and chronic disease management.",
  },
  {
    name: "Dr. Meera Nair",
    title: "Clinical Lead",
    experience: "9+ years",
    specialization: "Women's Health & Hormonal Balance",
    availability: "Tue, Thu, Sat - 11 AM to 7 PM",
    bio: "Specializes in fertility, hormonal wellness, and women's lifecycle care.",
  },
  {
    name: "Dr. Rohan Pillai",
    title: "Wellness Consultant",
    experience: "8+ years",
    specialization: "Digital Health & Partner Clinics",
    availability: "Mon-Sat - 9 AM to 8 PM",
    bio: "Focuses on practical lifestyle integration and digital health guidance.",
  },
];

const faqs = [
  {
    q: "How should I prepare for my first consultation?",
    a: "Wear loose, comfortable clothing. Avoid heavy meals 2 hours before. Write down any health concerns, current medications, and lifestyle habits. Have your health history ready.",
  },
  {
    q: "Can I book an online consultation?",
    a: "Yes! We offer secure video consultations. Choose 'Online Video Consultation' when booking and you'll receive a video call link.",
  },
  {
    q: "What is a dosha assessment?",
    a: "We analyze your unique constitution (Vata, Pitta, Kapha) through observation and pulse diagnosis to understand your health patterns.",
  },
  {
    q: "How long before I see results?",
    a: "Most people notice changes within 2-4 weeks. Chronic conditions may take 2-3 months. Consistency with recommendations is key.",
  },
  {
    q: "Do you provide follow-up support?",
    a: "Absolutely! We recommend follow-up consultations every 2-4 weeks initially, then monthly for maintenance.",
  },
];

export default function ConsultationPage() {
  const [selectedType, setSelectedType] = useState("initial");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    doctor: "",
    date: "",
    time: "",
    type: "initial",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", doctor: "", date: "", time: "", type: "initial", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 sm:py-20 lg:py-24">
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
              Book Your Session
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Personalized Ayurvedic Consultations
            </h1>
            <p className="mt-6 text-lg text-primary-200 sm:text-xl">
              Connect with our expert practitioners for a tailored wellness journey. First consultation with us is an
              investment in your lifelong health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">Choose Your Consultation</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Select the type of session that best fits your needs and schedule.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {consultationTypes.map((type, index) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedType(type.id)}
                className={`group cursor-pointer rounded-2xl border-2 p-6 transition-all sm:p-8 ${
                  selectedType === type.id
                    ? "border-primary-500 bg-primary-50 shadow-lg"
                    : "border-stone-200 bg-white hover:border-primary-300 hover:shadow-md"
                }`}
              >
                <h3 className="text-xl font-bold text-stone-900">{type.name}</h3>
                <div className="mt-2 flex items-center gap-4 text-sm text-stone-600">
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{type.duration}</span>
                  </div>
                  <div className="text-xl font-bold text-primary-600">{type.price}</div>
                </div>
                <p className="mt-4 text-stone-700">{type.description}</p>
                <ul className="mt-4 space-y-2">
                  {type.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-stone-600">
                      <CheckCircle size={16} className="mt-0.5 shrink-0 text-primary-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form & Practitioners */}
      <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-lg sm:p-8">
                <h3 className="text-2xl font-bold text-stone-900">Book Your Consultation</h3>
                <p className="mt-2 text-stone-600">Fill in your details and we'll confirm your slot within 24 hours.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-6 flex flex-col items-center rounded-xl bg-green-50 py-8 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="mt-4 text-xl font-bold text-stone-900">Booking Request Received!</h4>
                    <p className="mt-2 text-stone-600">
                      We'll send a confirmation email shortly. Check your inbox and spam folder.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-stone-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-stone-700">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-stone-700">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="type" className="block text-sm font-medium text-stone-700">
                          Consultation Type *
                        </label>
                        <select
                          id="type"
                          name="type"
                          value={formData.type}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        >
                          {consultationTypes.map((type) => (
                            <option key={type.id} value={type.id}>
                              {type.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="doctor" className="block text-sm font-medium text-stone-700">
                          Preferred Doctor *
                        </label>
                        <select
                          id="doctor"
                          name="doctor"
                          value={formData.doctor}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        >
                          <option value="">Select a doctor</option>
                          {practitioners.map((p) => (
                            <option key={p.name} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="date" className="block text-sm font-medium text-stone-700">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        />
                      </div>
                      <div>
                        <label htmlFor="time" className="block text-sm font-medium text-stone-700">
                          Preferred Time *
                        </label>
                        <input
                          type="time"
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="mt-1 w-full rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-stone-700">
                        Your Health Concerns (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="mt-1 w-full resize-none rounded-lg border border-stone-300 px-4 py-2 text-stone-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        placeholder="Tell us about your health goals or concerns..."
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full">
                      <Calendar size={18} className="mr-2" />
                      Confirm Booking
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Options */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="rounded-2xl bg-primary-600 p-6 text-white shadow-lg">
                <h4 className="text-lg font-bold">Need Help?</h4>
                <p className="mt-2 text-primary-100">
                  Our team is here to answer questions and help you find the right consultation.
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <a href="tel:+918874592420" className="flex items-center gap-2 hover:text-primary-200">
                    <Phone size={16} />
                    +91 88745 92420
                  </a>
                  <a href="mailto:shreehridayam@gmail.com" className="flex items-center gap-2 hover:text-primary-200">
                    <MessageCircle size={16} />
                    shreehridayam@gmail.com
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-primary-200 bg-primary-50 p-6">
                <h4 className="font-bold text-stone-900">Consultation Flow</h4>
                <ul className="mt-3 space-y-2 text-sm text-stone-700">
                  <li className="flex gap-2">
                    <span className="text-primary-600">1.</span>
                    <span>Submit booking form</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary-600">2.</span>
                    <span>Receive confirmation email</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary-600">3.</span>
                    <span>Join on video or visit clinic</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary-600">4.</span>
                    <span>Receive personalized care plan</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Practitioners */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">Meet Our Practitioners</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Experienced Ayurvedic doctors dedicated to your wellness journey.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {practitioners.map((doc, index) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg sm:p-8"
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-600">
                  {doc.name.charAt(0)}
                </div>
                <h3 className="mt-4 text-lg font-bold text-stone-900">{doc.name}</h3>
                <p className="text-sm font-semibold text-primary-600">{doc.title}</p>
                <p className="mt-1 text-xs text-stone-500">{doc.experience}</p>

                <p className="mt-3 text-sm text-stone-700">{doc.bio}</p>

                <div className="mt-4 space-y-2 text-sm text-stone-600">
                  <p>
                    <span className="font-semibold">Specialization:</span> {doc.specialization}
                  </p>
                  <p>
                    <span className="font-semibold">Available:</span> {doc.availability}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-stone-50 py-16 sm:py-20 lg:py-24">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle mx-auto max-w-2xl">
              Everything you need to know about our consultations.
            </p>
          </motion.div>

          <div className="mt-12 max-w-3xl space-y-4 mx-auto">
            {faqs.map((faq, index) => (
              <motion.details
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group rounded-xl border border-stone-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow"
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

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 py-16 sm:py-20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to Begin Your Wellness Journey?</h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-100">
              Scroll up to book your consultation, or reach out directly. We're here to support you.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
              <a href="#" onClick={() => window.scrollTo(0, 0)} className="btn-white">
                Back to Booking
                <ArrowRight size={18} className="ml-2" />
              </a>
              <a href="/contact" className="btn-outline-white">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
