"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Share2, Bookmark } from "lucide-react";

const blogPosts: Record<number, { title: string; excerpt: string; category: string; author: string; date: string; readTime: string; image: string; content: string }> = {
  1: {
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

### Positive Vata Traits
- Creative and innovative thinking
- Quick learning ability
- Adaptable and flexible
- Enthusiastic and energetic
- Good communication skills

### Challenges of Vata Imbalance
- Anxiety and nervousness
- Dry skin and constipation
- Poor sleep quality
- Cold hands and feet
- Scattered focus and forgetfulness

## Balancing Vata

Vata is balanced through warm, grounding practices and foods. Regular routines, warm oil massage (abhyanga), and cooked nourishing meals help stabilize this energy. Meditation and gentle yoga are also beneficial.

### Dietary Recommendations for Vata
- Warm, cooked meals
- Healthy fats (ghee, sesame oil)
- Root vegetables
- Grains like rice and wheat
- Warming spices like ginger and cumin

### Lifestyle Practices
- Maintain a consistent daily routine
- Warm oil massage (abhyanga)
- Gentle to moderate exercise
- Grounding practices like yoga and tai chi
- Adequate rest and early bedtime`,
  },
  2: {
    title: "Seasonal Eating: Spring Edition with Ayurveda",
    excerpt:
      "Discover which foods are best for spring according to Ayurvedic principles and how to transition your diet with the seasons.",
    category: "Lifestyle",
    author: "Dr. Meera Nair",
    date: "Jan 8, 2027",
    readTime: "6 min read",
    image: "🌱",
    content: `Spring is the season of renewal and growth. In Ayurveda, spring aligns with Kapha dosha, characterized by cool, moist, and heavy qualities. To balance spring's Kapha energy, we should favor light, warm, and stimulating foods.

## Why Seasonal Eating Matters

Seasonal eating aligns our nutrition with the natural rhythms of nature. Spring brings warming energy after winter's cold, and our bodies naturally seek lighter, more stimulating foods.

### Spring Foods to Embrace
- Leafy greens and bitter herbs
- Light grains like quinoa and millet
- Warming spices like ginger, turmeric, and black pepper
- Legumes and lentils
- Honey and warming teas
- Fresh sprouts

### Foods to Minimize in Spring
- Heavy, oily foods
- Cold drinks and frozen items
- Sweet dairy products
- Wheat and large grains in excess
- Nuts and seeds in excess

## Spring Lifestyle Tips

- Start your day with warm lemon water
- Include more physical activity
- Practice dynamic yoga and pranayama
- Cleanse with light foods and herbs
- Enjoy outdoor activities
- Spring cleaning (internal and external)`,
  },
  3: {
    title: "Panchakarma Detox: A Complete Guide",
    excerpt:
      "Understand the five cleansing therapies of Panchakarma and how they can rejuvenate your body and mind at a deep level.",
    category: "Treatments",
    author: "Dr. Aarav Gupta",
    date: "Jan 5, 2027",
    readTime: "12 min read",
    image: "🌿",
    content: `Panchakarma is the cornerstone detoxification and rejuvenation program in Ayurveda. The word "Pancha" means five, and "Karma" means action, referring to five therapeutic cleansing procedures.

## What is Panchakarma?

Panchakarma is a highly individualized treatment protocol designed to eliminate deep-seated toxins (ama) from the body and restore balance to the doshas. It's considered one of Ayurveda's most powerful healing modalities.

### The Five Karmas

**1. Vamana (Therapeutic Vomiting)**
- Cleanses excess Kapha from the upper digestive tract
- Best for respiratory issues, asthma, and congestion
- Performed under strict supervision

**2. Virechana (Therapeutic Purgation)**
- Eliminates excess Pitta through the intestines
- Beneficial for skin disorders, liver issues
- Gentle laxative therapy

**3. Basti (Enema Therapy)**
- Balances Vata and cleanses the colon
- Most important of the five therapies
- Multiple types for different conditions

**4. Nasya (Nasal Therapy)**
- Cleanses the head and sinus cavities
- Benefits mind, eyes, ears, and throat
- Supports respiratory and neurological health

**5. Raktamokshana (Blood Letting)**
- Removes toxins from the blood
- Used selectively for specific conditions
- Purifies and revitalizes

## Benefits of Panchakarma

- Deep cellular cleansing
- Restoration of digestive fire
- Mental clarity and emotional balance
- Rejuvenation and increased vitality
- Prevention of chronic diseases
- Enhanced immunity
- Better sleep and digestion

## When to Seek Panchakarma

- Seasonal transition (especially spring and fall)
- Chronic disease management
- Preventive wellness
- Post-recovery rejuvenation`,
  },
  4: {
    title: "The Art of Abhyanga: Self-Oil Massage",
    excerpt:
      "Learn the traditional technique of self-massage with warm oils to nourish your skin, calm your nervous system, and boost immunity.",
    category: "Wellness",
    author: "Dr. Meera Nair",
    date: "Dec 28, 2026",
    readTime: "7 min read",
    image: "💆",
    content: `Abhyanga, the practice of anointing the body with warm oils, is one of the most cherished Ayurvedic therapies. It nourishes the skin, calms the mind, and strengthens the nervous system.

## The Benefits of Regular Abhyanga

Regular abhyanga practice is transformative:
- Deeply nourishes and rejuvenates the skin
- Pacifies the nervous system
- Improves circulation and lymphatic flow
- Enhances sleep quality
- Increases resistance to stress and disease

## How to Perform Abhyanga at Home

1. Warm sesame, coconut, or specific dosha oils to body temperature
2. Apply from neck downward in circular motions
3. Pay special attention to joints and sensitive areas
4. Massage arms and legs with downward strokes
5. Let oil absorb for 10-15 minutes
6. Rinse with warm water and gentle soap

### Step-by-Step Guide
- Warm about 1/4 cup of oil
- Apply to scalp and massage gently
- Work down to face, ears, and neck
- Apply to arms with circular motions
- Massage chest and abdomen
- Work on legs and feet with long strokes
- Rest for 10-15 minutes
- Take a warm bath or shower

## Best Oils for Your Dosha

**Vata**: Sesame oil or warm herbal oils (grounding and warming)
**Pitta**: Coconut oil or cooling herbal oils (soothing and cooling)
**Kapha**: Mustard or warming oils (stimulating and light)

## Benefits

- Improved circulation and lymphatic flow
- Deep relaxation and stress relief
- Enhanced skin health and radiance
- Better sleep quality
- Stronger immune system`,
  },
  5: {
    title: "Herbal Teas for Daily Wellness",
    excerpt:
      "Discover simple herbal tea recipes that support digestion, immunity, and mental clarity throughout your day.",
    category: "Lifestyle",
    author: "Dr. Rohan Pillai",
    date: "Dec 22, 2026",
    readTime: "5 min read",
    image: "🍵",
    content: `Herbal teas are a simple yet powerful way to incorporate Ayurvedic principles into daily life. Each tea can be customized for your dosha and current health needs.

## Why Herbal Teas?

In Ayurveda, warm herbal teas are considered medicine. They support digestion, balance doshas, and provide nourishment. Each herb carries specific therapeutic properties.

## Morning Teas to Energize

**Ginger & Lemon**
- Stimulates digestion and immunity
- Warms the system
- Supports metabolism
- Recipe: Fresh ginger slices, lemon juice, honey

**Turmeric & Black Pepper**
- Anti-inflammatory and warming
- Supports liver function
- Golden milk alternative
- Recipe: Turmeric powder, black pepper, warm milk or water

## Evening Teas to Calm

**Chamomile & Ashwagandha**
- Promotes relaxation and sleep
- Reduces stress and anxiety
- Calms the nervous system
- Recipe: Chamomile flowers, ashwagandha powder, honey

**Brahmi & Rose**
- Cools the mind and soothes emotions
- Enhances mental clarity
- Balances Pitta
- Recipe: Brahmi leaves, rose petals, warm water

## All-Day Tea

**Cumin, Coriander & Fennel**
- Balances all doshas
- Aids digestion
- Supports nutrient absorption
- Recipe: Equal parts of each seed, boiled 5 minutes`,
  },
  6: {
    title: "Pitta Dosha Imbalance: Signs & Solutions",
    excerpt:
      "Recognize signs of excess Pitta (fire) in your body and learn practical ways to cool and balance this dynamic energy.",
    category: "Doshas",
    author: "Dr. Aarav Gupta",
    date: "Dec 15, 2026",
    readTime: "9 min read",
    image: "🔥",
    content: `Pitta dosha, composed of fire and water elements, governs metabolism, digestion, and transformation. While balanced Pitta creates intelligence and ambition, excess Pitta can manifest as anger, inflammation, and burnout.

## Understanding Pitta Dosha

Pitta is the fire element responsible for:
- Digestion and metabolism
- Body temperature regulation
- Mental sharpness and intellect
- Courage and determination
- Transformation and change

## Signs of Pitta Imbalance

### Physical Signs
- Acid reflux and loose stools
- Skin irritation and inflammation
- Excessive heat in body
- Premature graying or hair loss
- Inflammation in joints

### Mental/Emotional Signs
- Irritability and perfectionism
- Impatience and frustration
- Competitive nature
- Controlling tendencies
- Burnout and exhaustion

## How to Balance Pitta

### Dietary Approaches
- Embrace cooling foods (coconut, cucumber, lettuce)
- Include sweet tastes in moderation
- Avoid excess heat (spicy foods, alcohol)
- Drink cooling beverages (coconut water, rose water)
- Include healthy fats

### Physical Practices
- Practice meditation and breathing exercises
- Reduce competitive activities
- Swimming and water-based exercises
- Moon-gazing and stargazing
- Early evening walks

### Lifestyle Changes
- Maintain cool sleeping environment
- Avoid overheating situations
- Use coconut oil and cooling oils
- Practice forgiveness and letting go
- Set boundaries and pace yourself`,
  },
};

interface PageParams {
  params: {
    id: string;
  };
}

export default function BlogPostPage({ params }: PageParams) {
  const { id } = params;
  const postId = parseInt(id);
  const post = blogPosts[postId];

  if (!post) {
    return (
      <section className="py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold text-stone-900">Article Not Found</h1>
          <p className="mt-4 text-stone-600">The article you're looking for doesn't exist.</p>
          <Link href="/blog" className="btn-primary mt-6 inline-block">
            <ArrowLeft size={18} className="mr-2" />
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Back Button */}
      <section className="bg-stone-50 py-4">
        <div className="container-custom">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-12 sm:py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl font-bold text-stone-900 sm:text-5xl">{post.title}</h1>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-stone-600">
              <div className="flex items-center gap-2">
                <User size={18} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{post.date}</span>
              </div>
              <span>{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image */}
      <section className="bg-white py-8">
        <div className="container-custom">
          <div className="flex h-96 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-100 to-secondary-100 text-9xl">
            {post.image}
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="prose prose-lg max-w-none text-stone-700"
            >
              <div className="space-y-6 text-lg leading-relaxed">
                {post.content.split("\n\n").map((paragraph, index) => {
                  if (paragraph.startsWith("##")) {
                    return (
                      <h2 key={index} className="mt-8 text-3xl font-bold text-stone-900">
                        {paragraph.replace(/^##\s*/, "")}
                      </h2>
                    );
                  }
                  if (paragraph.startsWith("###")) {
                    return (
                      <h3 key={index} className="mt-6 text-2xl font-bold text-stone-900">
                        {paragraph.replace(/^###\s*/, "")}
                      </h3>
                    );
                  }
                  if (paragraph.startsWith("- ")) {
                    return (
                      <ul key={index} className="space-y-2 pl-6 list-disc">
                        {paragraph.split("\n").map((item, i) => (
                          <li key={i} className="text-stone-700">
                            {item.replace(/^- /, "")}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (paragraph.startsWith("**")) {
                    const parts = paragraph.split("**");
                    return (
                      <p key={index} className="text-stone-700">
                        <strong>{parts[1]}</strong>
                        {parts[2]}
                      </p>
                    );
                  }
                  return (
                    <p key={index} className="text-stone-700">
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </motion.article>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Share */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h4 className="font-bold text-stone-900 mb-4">Share Article</h4>
                <div className="space-y-2">
                  <button className="flex w-full items-center gap-2 rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700 hover:bg-blue-100 transition-colors">
                    <Share2 size={16} />
                    Facebook
                  </button>
                  <button className="flex w-full items-center gap-2 rounded-lg bg-sky-50 px-4 py-3 text-sm font-medium text-sky-700 hover:bg-sky-100 transition-colors">
                    <Share2 size={16} />
                    Twitter
                  </button>
                  <button className="flex w-full items-center gap-2 rounded-lg bg-stone-100 px-4 py-3 text-sm font-medium text-stone-700 hover:bg-stone-200 transition-colors">
                    <Bookmark size={16} />
                    Save Article
                  </button>
                </div>
              </div>

              {/* Author */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h4 className="font-bold text-stone-900 mb-4">About Author</h4>
                <div className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-600">
                    {post.author.charAt(0)}
                  </div>
                  <p className="mt-3 font-semibold text-stone-900">{post.author}</p>
                  <p className="mt-1 text-sm text-stone-600">Ayurvedic Practitioner</p>
                </div>
              </div>

              {/* Related Articles */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6">
                <h4 className="font-bold text-stone-900 mb-4">Related Articles</h4>
                <div className="space-y-3">
                  {Object.entries(blogPosts)
                    .slice(0, 3)
                    .map(([key, p]) => (
                      <Link
                        key={key}
                        href={`/blog/${key}`}
                        className="block rounded-lg bg-stone-50 p-3 text-sm font-medium text-stone-900 hover:bg-primary-50 hover:text-primary-700 transition-colors line-clamp-2"
                      >
                        {p.title}
                      </Link>
                    ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 py-16 sm:py-20">
        <div className="container-custom text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to Start Your Wellness Journey?</h2>
            <p className="mt-4">Book a consultation with our expert practitioners.</p>
            <Link href="/consultation" className="btn-white mt-6 inline-flex items-center">
              Book Consultation
              <ArrowLeft size={18} className="ml-2 rotate-180" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
