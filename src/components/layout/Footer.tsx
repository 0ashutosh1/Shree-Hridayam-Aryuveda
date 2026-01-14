import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  services: [
    { name: "Panchakarma", href: "/treatments/panchakarma" },
    { name: "Ayurvedic Consultation", href: "/consultation" },
    { name: "Yoga & Meditation", href: "/treatments/yoga" },
    { name: "Herbal Therapy", href: "/treatments/herbal" },
    { name: "Wellness Programs", href: "/treatments/wellness" },
  ],
  quickLinks: [
    { name: "About Us", href: "/about" },
    { name: "Our Products", href: "/products" },
    { name: "Success Stories", href: "/testimonials" },
    { name: "Blog & Articles", href: "/blog" },
    { name: "Careers", href: "/careers" },
  ],
  support: [
    { name: "FAQs", href: "/faq" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refund" },
    { name: "Contact Us", href: "/contact" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Youtube", icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-primary-900 to-primary-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-primary-800">
        <div className="container-custom py-10 sm:py-12 lg:py-16">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row lg:gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-bold sm:text-2xl lg:text-3xl">
                Subscribe to Our Wellness Newsletter
              </h3>
              <p className="mt-2 text-sm text-primary-200 sm:text-base">
                Get Ayurvedic tips, exclusive offers & wellness insights delivered weekly.
              </p>
            </div>
            <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-full bg-white/10 px-5 py-3 text-sm text-white placeholder-primary-300 backdrop-blur-sm transition-all focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-secondary-400"
              />
              <button
                type="submit"
                className="btn-gold group flex items-center justify-center gap-2"
              >
                Subscribe
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          {/* Brand Section */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block rounded-xl bg-white p-2">
              <Image
                src="/images/logo.png"
                alt="Shree Hridayam Ayurveda"
                width={180}
                height={70}
                className="h-16 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-200 sm:text-base">
              Embracing the ancient wisdom of Ayurveda to bring balance, health,
              and harmony to modern life. Your journey to holistic wellness
              begins here.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:bg-secondary-500 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Our Services
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-200 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-200 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary-400">
              Get in Touch
            </h4>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href="tel:+918874592420"
                  className="flex items-start gap-3 text-sm text-primary-200 transition-colors hover:text-white"
                >
                  <Phone size={18} className="mt-0.5 shrink-0 text-secondary-400" />
                  <span>+91 88745 92420</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:shreehridayam@gmail.com"
                  className="flex items-start gap-3 text-sm text-primary-200 transition-colors hover:text-white"
                >
                  <Mail size={18} className="mt-0.5 shrink-0 text-secondary-400" />
                  <span>shreehridayam@gmail.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-sm text-primary-200">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-secondary-400" />
                  <span>
                    Nanak Nagar Pachpedia Road
                    <br />
                    Khirighat, Basti 272002, Uttar Pradesh, India
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-800">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-center text-xs text-primary-300 sm:text-left sm:text-sm">
            © {new Date().getFullYear()} Shree Hridayam Ayurveda. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-xs text-primary-300 sm:gap-6 sm:text-sm">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="transition-colors hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
