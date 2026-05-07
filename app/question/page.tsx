"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const categories = [
  "Love & Relationships",
  "Career & Work",
  "Wealth & Finance",
  "Health & Emotional State",
  "Life Decisions",
  "Study & Growth",
  "General Guidance",
];

const stars = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 29) % 100}%`,
  top: `${(i * 61) % 100}%`,
  size: 2 + (i % 3),
  delay: (i % 6) * 0.35,
  duration: 2.5 + (i % 4) * 1.1,
}));

export default function QuestionPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#06030f] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(138,92,255,0.2),transparent_35%),radial-gradient(circle_at_82%_12%,rgba(73,186,255,0.13),transparent_35%),radial-gradient(circle_at_50%_85%,rgba(255,73,180,0.12),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),rgba(0,0,0,0.3))]" />

      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white/70 shadow-[0_0_18px_rgba(168,216,255,0.9)]"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              opacity: [0.25, 0.95, 0.25],
              y: [0, -10, 0],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-3xl items-center px-5 py-10 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full rounded-3xl border border-violet-200/20 bg-white/6 p-5 shadow-[0_0_30px_rgba(138,98,255,0.25)] backdrop-blur-xl sm:p-8"
        >
          <h1 className="bg-gradient-to-b from-white via-violet-100 to-cyan-200 bg-clip-text text-2xl font-semibold text-transparent sm:text-3xl">
            Ask the Cards
          </h1>
          <p className="mt-2 text-sm text-violet-100/75 sm:text-base">
            Share your intention and choose a path for guidance.
          </p>

          <motion.textarea
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            placeholder="Enter your question..."
            className="mt-6 h-48 w-full resize-none rounded-2xl border border-violet-200/20 bg-[#110a24]/70 p-4 text-sm text-violet-50 placeholder:text-violet-200/45 focus:border-violet-300/60 focus:outline-none focus:ring-2 focus:ring-violet-400/30 sm:h-56 sm:text-base"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + index * 0.05, duration: 0.45 }}
                className="rounded-full border border-violet-300/35 bg-violet-500/12 px-4 py-2 text-xs text-violet-100 transition-colors hover:bg-violet-500/25 sm:text-sm"
                type="button"
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: "0 0 30px rgba(166, 99, 255, 0.6)",
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/draw")}
            type="button"
            className="mt-8 w-full rounded-full border border-violet-300/45 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-5 py-3 text-sm font-medium text-white shadow-[0_0_22px_rgba(181,126,255,0.42)] sm:text-base"
          >
            Continue
          </motion.button>
        </motion.div>
      </section>
    </main>
  );
}
