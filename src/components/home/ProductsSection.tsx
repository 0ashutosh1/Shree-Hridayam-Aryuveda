"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShoppingCart, Star, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Triphala Churna",
    category: "Digestive Health",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 245,
    image: "/products/triphala.jpg",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Ashwagandha Capsules",
    category: "Stress & Energy",
    price: 449,
    originalPrice: 599,
    rating: 4.9,
    reviews: 189,
    image: "/products/ashwagandha.jpg",
    tag: "Popular",
  },
  {
    id: 3,
    name: "Brahmi Brain Tonic",
    category: "Mental Wellness",
    price: 349,
    originalPrice: 449,
    rating: 4.7,
    reviews: 156,
    image: "/products/brahmi.jpg",
    tag: null,
  },
  {
    id: 4,
    name: "Chyawanprash",
    category: "Immunity Booster",
    price: 599,
    originalPrice: 799,
    rating: 4.9,
    reviews: 312,
    image: "/products/chyawanprash.jpg",
    tag: "New",
  },
];

export default function ProductsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-between gap-6 sm:flex-row"
        >
          <div className="text-center sm:text-left">
            <span className="inline-block rounded-full bg-secondary-100 px-4 py-1.5 text-sm font-semibold text-secondary-700">
              Shop Ayurveda
            </span>
            <h2 className="section-title mt-4">
              Premium <span className="gradient-text">Herbal Products</span>
            </h2>
          </div>
          <Link href="/products" className="btn-secondary hidden sm:inline-flex">
            Browse All Products
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="mt-10 grid gap-6 sm:mt-12 grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-stone-100 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Wishlist Button */}
              <button className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-stone-400 backdrop-blur-sm transition-all hover:bg-white hover:text-rose-500 sm:h-10 sm:w-10">
                <Heart size={16} className="sm:hidden" />
                <Heart size={18} className="hidden sm:block" />
              </button>

              {/* Tag */}
              {product.tag && (
                <span
                  className={`absolute left-3 top-3 z-10 rounded-full px-2 py-1 text-xs font-semibold text-white sm:px-3 ${
                    product.tag === "Bestseller"
                      ? "bg-primary-600"
                      : product.tag === "Popular"
                      ? "bg-secondary-500"
                      : "bg-rose-500"
                  }`}
                >
                  {product.tag}
                </span>
              )}

              {/* Image */}
              <div className="aspect-square overflow-hidden bg-gradient-to-br from-stone-50 to-stone-100">
                <div className="flex h-full items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <div className="h-20 w-20 rounded-full bg-primary-100/50 sm:h-24 sm:w-24" />
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                <p className="text-xs font-medium text-primary-600">
                  {product.category}
                </p>
                <h3 className="mt-1 text-sm font-bold text-stone-900 line-clamp-1 sm:text-base">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="mt-2 flex items-center gap-1">
                  <Star size={12} className="fill-secondary-400 text-secondary-400 sm:hidden" />
                  <Star size={14} className="hidden fill-secondary-400 text-secondary-400 sm:block" />
                  <span className="text-xs font-medium text-stone-700 sm:text-sm">
                    {product.rating}
                  </span>
                  <span className="text-xs text-stone-400">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="mt-2 flex items-center gap-2 sm:mt-3">
                  <span className="text-base font-bold text-stone-900 sm:text-lg">
                    ₹{product.price}
                  </span>
                  <span className="text-xs text-stone-400 line-through sm:text-sm">
                    ₹{product.originalPrice}
                  </span>
                  <span className="text-xs font-medium text-green-600 sm:text-sm">
                    {Math.round(
                      ((product.originalPrice - product.price) /
                        product.originalPrice) *
                        100
                    )}
                    % off
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-50 py-2 text-xs font-semibold text-primary-700 transition-all hover:bg-primary-600 hover:text-white sm:mt-4 sm:rounded-xl sm:py-2.5 sm:text-sm">
                  <ShoppingCart size={14} className="sm:hidden" />
                  <ShoppingCart size={16} className="hidden sm:block" />
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/products" className="btn-secondary">
            Browse All Products
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
