"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RefreshCw, Sparkles } from "lucide-react";

const questions = [
  {
    id: "body-frame",
    text: "Body frame and build",
    options: [
      { label: "Light, lean, finds it hard to gain weight", dosha: "Vata" },
      { label: "Medium, athletic, gains and loses weight easily", dosha: "Pitta" },
      { label: "Sturdy, broad, gains weight easily", dosha: "Kapha" },
    ],
  },
  {
    id: "skin-hair",
    text: "Skin & hair tendencies",
    options: [
      { label: "Dry skin, frizzy hair, easily rough", dosha: "Vata" },
      { label: "Warm, reddish skin, prone to sensitivity or acne", dosha: "Pitta" },
      { label: "Oily, soft, thick hair, well-hydrated skin", dosha: "Kapha" },
    ],
  },
  {
    id: "temperature",
    text: "Temperature comfort",
    options: [
      { label: "Prefers warmth, dislikes cold", dosha: "Vata" },
      { label: "Feels hot often, prefers cool environments", dosha: "Pitta" },
      { label: "Tolerates cold well, dislikes damp cold", dosha: "Kapha" },
    ],
  },
  {
    id: "appetite",
    text: "Appetite & digestion",
    options: [
      { label: "Variable appetite, bloating or gas common", dosha: "Vata" },
      { label: "Strong appetite, gets irritable if meals are late", dosha: "Pitta" },
      { label: "Slow, steady appetite, may feel heavy after eating", dosha: "Kapha" },
    ],
  },
  {
    id: "bowel",
    text: "Bowel habits",
    options: [
      { label: "Tendency to dryness/constipation, irregular", dosha: "Vata" },
      { label: "Loose stools or tendency to acidity", dosha: "Pitta" },
      { label: "Regular, formed stools, may feel sluggish", dosha: "Kapha" },
    ],
  },
  {
    id: "sleep",
    text: "Sleep pattern",
    options: [
      { label: "Light, broken sleep; difficulty falling asleep", dosha: "Vata" },
      { label: "Moderate sleep; wakes fresh but may wake hot", dosha: "Pitta" },
      { label: "Deep, long sleep; hard to wake up", dosha: "Kapha" },
    ],
  },
  {
    id: "energy",
    text: "Energy & pace",
    options: [
      { label: "Bursts of energy then fatigue; moves quickly", dosha: "Vata" },
      { label: "Steady, driven, focused energy", dosha: "Pitta" },
      { label: "Enduring, slow to start but sustained", dosha: "Kapha" },
    ],
  },
  {
    id: "mood",
    text: "Emotional tendencies",
    options: [
      { label: "Anxious, worried, easily overwhelmed", dosha: "Vata" },
      { label: "Irritable when stressed, perfectionistic", dosha: "Pitta" },
      { label: "Calm, steady, sometimes withdrawn or lethargic", dosha: "Kapha" },
    ],
  },
  {
    id: "memory",
    text: "Memory style",
    options: [
      { label: "Learns fast, forgets fast", dosha: "Vata" },
      { label: "Sharp, precise, remembers details", dosha: "Pitta" },
      { label: "Slow to learn but retains long", dosha: "Kapha" },
    ],
  },
  {
    id: "voice",
    text: "Voice & speech",
    options: [
      { label: "Fast, variable, sometimes hoarse", dosha: "Vata" },
      { label: "Clear, sharp, commanding", dosha: "Pitta" },
      { label: "Deep, slow, melodious", dosha: "Kapha" },
    ],
  },
  {
    id: "cravings",
    text: "Food cravings",
    options: [
      { label: "Warm, hearty foods; dislikes cold salads", dosha: "Vata" },
      { label: "Cool, sweet, refreshing foods", dosha: "Pitta" },
      { label: "Light, spicy foods to counter heaviness", dosha: "Kapha" },
    ],
  },
  {
    id: "stress",
    text: "Response to stress",
    options: [
      { label: "Becomes scattered or restless", dosha: "Vata" },
      { label: "Becomes reactive or controlling", dosha: "Pitta" },
      { label: "Withdraws, slows down, may overeat or oversleep", dosha: "Kapha" },
    ],
  },
];

const doshaDetails: Record<"Vata" | "Pitta" | "Kapha", { title: string; summary: string; tips: string[] }> = {
  Vata: {
    title: "Vata (Air + Space)",
    summary:
      "Creative, quick, and energetic when balanced; may feel anxious, cold, or irregular when imbalanced.",
    tips: [
      "Favor warm, cooked, grounding meals with healthy fats",
      "Keep a regular routine for sleep, meals, and movement",
      "Gentle yoga, breathwork, and oil massage (abhyanga) help stabilize",
    ],
  },
  Pitta: {
    title: "Pitta (Fire + Water)",
    summary:
      "Focused, driven, and bright when balanced; may feel hot, irritable, or inflamed when imbalanced.",
    tips: [
      "Favor cooling, hydrating foods; avoid skipping meals",
      "Prioritize pauses, nature time, and calming breath practices",
      "Moderate exercise; avoid overheating environments",
    ],
  },
  Kapha: {
    title: "Kapha (Earth + Water)",
    summary:
      "Grounded, patient, and resilient when balanced; may feel heavy, sluggish, or stuck when imbalanced.",
    tips: [
      "Favor light, warm, gently spicy foods",
      "Daily movement with variety and a bit of challenge",
      "Declutter spaces and routines to avoid stagnation",
    ],
  },
};

function calculateResult(answers: Record<string, string>) {
  const scores = { Vata: 0, Pitta: 0, Kapha: 0 } as Record<"Vata" | "Pitta" | "Kapha", number>;
  Object.values(answers).forEach((dosha) => {
    if (dosha === "Vata" || dosha === "Pitta" || dosha === "Kapha") {
      scores[dosha] += 1;
    }
  });

  const entries = Object.entries(scores) as ["Vata" | "Pitta" | "Kapha", number][];
  const sorted = entries.sort((a, b) => b[1] - a[1]);
  const topScore = sorted[0][1];
  const topDoshas = sorted.filter(([, score]) => score === topScore).map(([dosha]) => dosha);
  const secondary = sorted.find(([, score]) => score < topScore)?.[0] ?? null;

  return { scores, topDoshas, secondary };
}

export default function DoshaQuizPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = useMemo(() => Object.keys(answers).length === questions.length, [answers]);
  const result = useMemo(() => (submitted ? calculateResult(answers) : null), [answers, submitted]);

  const handleSelect = (questionId: string, dosha: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: dosha }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section className="bg-gradient-to-b from-primary-50 via-white to-secondary-50 py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:items-start">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-sm font-semibold text-primary-700">
                <Sparkles size={16} /> Free Dosha Assessment
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold text-stone-900 sm:text-5xl">
                Discover Your Ayurvedic Constitution
              </h1>
              <p className="mt-4 text-lg text-stone-600 sm:text-xl">
                Answer a few questions to understand whether Vata, Pitta, Kapha, or a combination is most
                prominent for you right now.
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              {questions.map((q, idx) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-base font-semibold text-stone-900 sm:text-lg">{q.text}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {q.options.map((opt) => {
                          const selected = answers[q.id] === opt.dosha;
                          return (
                            <button
                              key={opt.label}
                              type="button"
                              onClick={() => handleSelect(q.id, opt.dosha)}
                              className={`text-left rounded-xl border px-4 py-3 text-sm font-medium transition-all sm:text-base ${
                                selected
                                  ? "border-primary-500 bg-primary-50 text-primary-700 shadow-sm"
                                  : "border-stone-200 bg-white text-stone-700 hover:border-primary-200 hover:bg-primary-50"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={!allAnswered}
                  className="btn-primary inline-flex items-center disabled:cursor-not-allowed disabled:opacity-70"
                >
                  Get My Dosha Result
                  <ArrowRight size={18} className="ml-2" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-secondary inline-flex items-center"
                >
                  <RefreshCw size={16} className="mr-2" />
                  Start Over
                </button>
              </div>
              {!allAnswered && (
                <p className="text-sm text-stone-500">Please answer all questions to see your result.</p>
              )}
            </form>
          </div>

          <div className="sticky top-28 space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-md">
            {result ? (
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">Your Dosha Snapshot</p>
                <h2 className="mt-2 text-2xl font-bold text-stone-900">
                  {result.topDoshas.length === 1
                    ? doshaDetails[result.topDoshas[0]].title
                    : `${result.topDoshas.join(" + ")} (Dual Constitution)`}
                </h2>
                <p className="mt-3 text-stone-700">
                  {result.topDoshas.length === 1
                    ? doshaDetails[result.topDoshas[0]].summary
                    : "You show a dual-dosha pattern. Support both by following balanced, seasonal routines."}
                </p>

                {result.topDoshas.length === 1 && (
                  <ul className="mt-4 space-y-2 text-sm text-stone-700">
                    {doshaDetails[result.topDoshas[0]].tips.map((tip) => (
                      <li key={tip} className="flex gap-2">
                        <span className="text-primary-600">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 rounded-xl bg-primary-50 p-4 text-sm text-primary-800">
                  <p className="font-semibold">Scores</p>
                  <p className="mt-1">Vata: {result.scores.Vata} · Pitta: {result.scores.Pitta} · Kapha: {result.scores.Kapha}</p>
                  {result.secondary && result.topDoshas.length === 1 && (
                    <p className="mt-1 text-primary-700">Secondary influence: {result.secondary}</p>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">How it works</p>
                <ul className="mt-3 space-y-2 text-sm text-stone-700">
                  <li>• Answer each question based on your long-term tendencies (not just today).</li>
                  <li>• Scores map to Vata, Pitta, and Kapha to suggest your dominant dosha.</li>
                  <li>• For medical concerns, consult a qualified Ayurvedic practitioner.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
