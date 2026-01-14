"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ShoppingBag, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Treatments", href: "/treatments" },
  { name: "Products", href: "/products" },
  { name: "Consultation", href: "/consultation" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden bg-primary-800 py-2 text-white sm:block">
        <div className="container-custom flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <a
              href="tel:+918874592420"
              className="flex items-center gap-1 transition-colors hover:text-primary-200"
            >
              <Phone size={14} />
              <span>+91 88745 92420</span>
            </a>
            <span className="hidden text-primary-300 md:inline">|</span>
            <span className="hidden md:inline">Mon - Sat: 9:00 AM - 7:00 PM</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="flex items-center gap-1 transition-colors hover:text-primary-200"
            >
              <User size={14} />
              <span>Login</span>
            </Link>
            <span className="text-primary-300">|</span>
            <Link
              href="/cart"
              className="flex items-center gap-1 transition-colors hover:text-primary-200"
            >
              <ShoppingBag size={14} />
              <span>Cart (0)</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 shadow-lg backdrop-blur-md"
            : "bg-white"
        }`}
      >
        <nav className="container-custom">
          <div className="flex h-16 items-center justify-between sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="Shree Hridayam Ayurveda"
                width={160}
                height={60}
                className="h-14 w-auto sm:h-16"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-all duration-200 hover:bg-primary-50 hover:text-primary-700 xl:px-4"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden items-center gap-3 lg:flex">
              <Link href="/consultation" className="btn-primary">
                Book Consultation
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/cart"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-700 transition-colors hover:bg-primary-100"
              >
                <ShoppingBag size={20} />
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-700 transition-colors hover:bg-primary-100"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-stone-100 bg-white lg:hidden"
            >
              <div className="container-custom py-4">
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="block rounded-lg px-4 py-3 text-base font-medium text-stone-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-3 border-t border-stone-100 pt-4">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="btn-secondary w-full text-center"
                  >
                    Login / Register
                  </Link>
                  <Link
                    href="/consultation"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full text-center"
                  >
                    Book Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
