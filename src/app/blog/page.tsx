"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, User, ArrowRight, Bookmark } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Understanding Vata Dosha: The Energy of Movement",
    excerpt:
      "Learn about Vata dosha, the air and space energy that governs movement, communication, and creativity in your body and mind.",
    category: "Doshas",
    author: "Dr. Aarav Gupta",
    date: "Jan 10, 2027",
    readTime: "8 min read",
    image: "🌬️",
    content: `Vata dosha is one of the three fundamental energies in Ayurveda, composed of air and space elements. It governs all movement in the body and mind, including nerve impulses, circulation, and thoughts.

## Characteristics of Vata

When Vata is balanced, people tend to be creative, quick-thinking, and energetic. They have good adaptability and natural enthusiasm. However, when Vata becomes imbalanced, it can lead to anxiety, dry skin, irregular digestion, and scattered thoughts.

## Common Vata Imbalances

- Anxiety and nervousness
- Dry skin and constipation
- Poor sleep quality
- Cold hands and feet
- Scattered focus

## Balancing Vata

Vata is balanced through warm, grounding practices and foods. Regular routines, warm oil massage (abhyanga), and cooked nourishing meals help stabilize this energy. Meditation and gentle yoga are also beneficial.`,
  },
  {
    id: 2,
    title: "Seasonal Eating: Spring Edition with Ayurveda",
    excerpt:
      "Discover which foods are best for spring according to Ayurvedic principles and how to transition your diet with the seasons.",
    category: "Lifestyle",
    author: "Dr. Meera Nair",
    date: "Jan 8, 2027",
    readTime: "6 min read",
    image: "🌱",
    content: `Spring is the season of renewal and growth. In Ayurveda, spring aligns with Kapha dosha, characterized by cool, moist, and heavy qualities. To balance spring's Kapha energy, we should favor light, warm, and stimulating foods.

## Spring Foods to Embrace

- Leafy greens and bitter herbs
- Light grains like quinoa and millet
- Warming spices like ginger, turmeric, and black pepper
- Legumes and lentils
- Honey and warming teas

## Foods to Minimize in Spring

- Heavy, oily foods
- Cold drinks and frozen items
- Sweet dairy products
- Wheat and large grains

## Spring Lifestyle Tips

- Start your day with warm lemon water
- Include more physical activity
- Practice dynamic yoga and pranayama
- Cleanse with light foods and herbs`,
  },
  {
    id: 3,
    title: "Panchakarma Detox: A Complete Guide",
    excerpt:
      "Understand the five cleansing therapies of Panchakarma and how they can rejuvenate your body and mind at a deep level.",
    category: "Treatments",
    author: "Dr. Aarav Gupta",
    date: "Jan 5, 2027",
    readTime: "12 min read",
    image: "🌿",
    content: `Panchakarma is the cornerstone detoxification and rejuvenation program in Ayurveda. The word "Pancha" means five, and "Karma" means action, referring to five therapeutic cleansing procedures.

## The Five Karmas

1. **Vamana (Therapeutic Vomiting)** - Cleanses excess Kapha from the upper digestive tract
2. **Virechana (Therapeutic Purgation)** - Eliminates excess Pitta through the intestines
3. **Basti (Enema Therapy)** - Balances Vata and cleanses the colon
4. **Nasya (Nasal Therapy)** - Cleanses the head and sinus cavities
5. **Raktamokshana (Blood Letting)** - Removes toxins from the blood

## Benefits of Panchakarma

- Deep cellular cleansing
- Restoration of digestive fire
- Mental clarity and emotional balance
- Rejuvenation and increased vitality
- Prevention of chronic diseases`,
  },
  {
    id: 4,
    title: "The Art of Abhyanga: Self-Oil Massage",
    excerpt:
      "Learn the traditional technique of self-massage with warm oils to nourish your skin, calm your nervous system, and boost immunity.",
    category: "Wellness",
    author: "Dr. Meera Nair",
    date: "Dec 28, 2026",
    readTime: "7 min read",
    image: "💆",
    content: `Abhyanga, the practice of anointing the body with warm oils, is one of the most cherished Ayurvedic therapies. It nourishes the skin, calms the mind, and strengthens the nervous system.

## How to Perform Abhyanga at Home

1. Warm sesame, coconut, or specific dosha oils
2. Apply from neck downward in circular motions
3. Pay special attention to joints
4. Let oil absorb for 10-15 minutes
5. Rinse with warm water and gentle soap

## Best Oils for Your Dosha

- **Vata**: Sesame oil or warm herbal oils
- **Pitta**: Coconut oil or cooling herbal oils
- **Kapha**: Mustard or warming oils

## Benefits

- Improved circulation and lymphatic flow
- Deep relaxation
- Enhanced skin health
- Better sleep quality`,
  },
  {
    id: 5,
    title: "Herbal Teas for Daily Wellness",
    excerpt:
      "Discover simple herbal tea recipes that support digestion, immunity, and mental clarity throughout your day.",
    category: "Lifestyle",
    author: "Dr. Rohan Pillai",
    date: "Dec 22, 2026",
    readTime: "5 min read",
    image: "🍵",
    content: `Herbal teas are a simple yet powerful way to incorporate Ayurvedic principles into daily life. Each tea can be customized for your dosha and current health needs.

## Morning Teas to Energize

- **Ginger & Lemon**: Stimulates digestion and immunity
- **Turmeric & Black Pepper**: Anti-inflammatory and warming

## Evening Teas to Calm

- **Chamomile & Ashwagandha**: Promotes relaxation and sleep
- **Brahmi & Rose**: Cools the mind and soothes emotions

## All-Day Tea

- **Cumin, Coriander & Fennel**: Balances all doshas and aids digestion`,
  },
  {
    id: 6,
    title: "Pitta Dosha Imbalance: Signs & Solutions",
    excerpt:
      "Recognize signs of excess Pitta (fire) in your body and learn practical ways to cool and balance this dynamic energy.",
    category: "Doshas",
    author: "Dr. Aarav Gupta",
    date: "Dec 15, 2026",
    readTime: "9 min read",
    image: "🔥",
    content: `Pitta dosha, composed of fire and water elements, governs metabolism, digestion, and transformation. While balanced Pitta creates intelligence and ambition, excess Pitta can manifest as anger, inflammation, and burnout.

## Signs of Pitta Imbalance

- Acid reflux and loose stools
- Skin irritation and inflammation
- Irritability and perfectionism
- Excessive heat in body
- Premature graying or hair loss

## How to Balance Pitta

- Embrace cooling foods and herbs
- Practice meditation and breathing exercises
- Reduce competitive activities
- Stay hydrated with cooling drinks
- Use coconut oil and cooling oils
- Engage in water-based activities`,
  },
];

const categories = ["All", "Doshas", "Lifestyle", "Treatments", "Wellness"];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const featuredPost = blogPosts[0];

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
              Wellness Insights
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Ayurvedic Wisdom & Modern Wellness
            </h1>
            <p className="mt-6 text-lg text-primary-200 sm:text-xl">
              Explore practical tips, dosha insights, and holistic lifestyle guidance to support your journey toward
              balance and vitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="relative -mt-12 py-12 sm:py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-0">
              <div className="flex h-64 items-center justify-center bg-gradient-to-br from-primary-100 to-secondary-100 text-6xl lg:h-auto">
                {featuredPost.image}
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <div className="mb-4 flex items-center gap-2">
                  <span className="inline-block rounded-full bg-secondary-100 px-3 py-1 text-xs font-semibold text-secondary-700">
                    Featured
                  </span>
                  <span className="text-xs font-semibold text-stone-500">{featuredPost.category}</span>
                </div>
                <h2 className="text-2xl font-bold text-stone-900 sm:text-3xl">{featuredPost.title}</h2>
                <p className="mt-4 text-stone-600">{featuredPost.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-stone-500">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{featuredPost.date}</span>
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                <Link
                  href={`/blog/${featuredPost.id}`}
                  className="btn-primary mt-6 w-fit inline-flex items-center"
                >
                  Read Full Article
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-12 sm:py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white py-3 pl-12 pr-4 text-stone-900 placeholder-stone-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-primary-600 text-white shadow-md"
                      : "border border-stone-300 bg-white text-stone-700 hover:border-primary-300 hover:bg-primary-50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Results count */}
            <p className="text-sm text-stone-600">
              {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          {filteredPosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Post Image */}
                  <div className="flex h-40 items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 text-4xl group-hover:scale-105 transition-transform">
                    {post.image}
                  </div>

                  {/* Post Content */}
                  <div className="flex flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="mb-3 flex items-center gap-2">
                        <span className="rounded-full bg-primary-100 px-2 py-1 text-xs font-semibold text-primary-700">
                          {post.category}
                        </span>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <h3 className="text-lg font-bold text-stone-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                      </Link>
                      <p className="mt-3 text-sm text-stone-600 line-clamp-2">{post.excerpt}</p>
                    </div>

                    <div className="mt-5 border-t border-stone-100 pt-4">
                      <div className="flex items-center justify-between text-xs text-stone-500">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User size={14} />
                            {post.author}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {post.date}
                          </span>
                        </div>
                        <Bookmark
                          size={16}
                          className="cursor-pointer text-stone-400 hover:text-primary-600 transition-colors"
                        />
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs font-medium text-stone-600">{post.readTime}</span>
                        <Link
                          href={`/blog/${post.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700"
                        >
                          Read More
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-2xl bg-stone-50 py-16"
            >
              <p className="text-lg font-semibold text-stone-700">No articles found</p>
              <p className="mt-2 text-stone-600">Try adjusting your search or filter criteria.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                }}
                className="btn-secondary mt-6"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-16 sm:py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center text-white"
          >
            <h2 className="text-3xl font-bold sm:text-4xl">Get Wellness Tips Delivered Weekly</h2>
            <p className="mt-4">Subscribe to our newsletter for Ayurvedic insights and wellness guidance.</p>
            <form className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 rounded-lg bg-white/20 px-4 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:bg-white/30 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-white px-6 py-3 font-semibold text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
