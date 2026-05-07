"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: (i % 7) * 0.35,
  duration: 2.8 + (i % 5) * 0.8,
}));

const cards = [
  { emoji: "🌟", title: "The Star", delay: 0 },
  { emoji: "🃏", title: "The Fool", delay: 0.2 },
  { emoji: "❤️", title: "The Lovers", delay: 0.4 },
];

export default function Home() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070412] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(144,101,255,0.2),transparent_38%),radial-gradient(circle_at_80%_15%,rgba(78,210,255,0.14),transparent_35%),radial-gradient(circle_at_50%_85%,rgba(255,78,194,0.12),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.03),rgba(0,0,0,0.25))]" />

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-16 sm:px-10">
        <div className="absolute inset-0 -z-10">
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute rounded-full bg-white/70 shadow-[0_0_18px_rgba(166,217,255,0.9)]"
              style={{
                left: particle.left,
                top: particle.top,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.35, 0.95, 0.35],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs tracking-[0.2em] text-violet-200/90 uppercase backdrop-blur-md">
            Mystical AI Tarot
          </p>
          <h1 className="bg-gradient-to-b from-white via-violet-100 to-cyan-200 bg-clip-text text-3xl leading-tight font-semibold text-transparent sm:text-5xl">
            Destiny never gives answers directly, but it always leaves clues.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-violet-100/80 sm:text-base">
            Receive immersive AI tarot guidance for love, career, wealth, and
            life direction.
          </p>

          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 0 32px rgba(157, 93, 255, 0.6)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => router.push("/question")}
            className="mt-8 rounded-full border border-violet-300/50 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 py-3 text-sm font-medium text-white shadow-[0_0_20px_rgba(180,120,255,0.45)] transition-all duration-300 sm:text-base"
          >
            Start Reading
          </motion.button>
        </motion.div>

        <div className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-6 sm:grid-cols-3">
          {cards.map((card) => (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay, duration: 0.9, ease: "easeOut" }}
              whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              className="relative rounded-3xl border border-violet-200/20 bg-white/6 p-6 text-center shadow-[0_0_24px_rgba(137,104,255,0.25)] backdrop-blur-xl"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                transition={{
                  duration: 4.2,
                  delay: card.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-4xl sm:text-5xl"
              >
                {card.emoji}
              </motion.div>
              <h3 className="mt-4 text-lg font-medium text-violet-100">{card.title}</h3>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
