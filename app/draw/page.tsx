"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { drawTarotCards } from "@/lib/drawCards";

export default function DrawPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const question = searchParams.get("question") || "";
  const category = searchParams.get("category") || "";

  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  const handleSelect = (index: number) => {
    if (selectedCards.length >= 3) return;
    if (selectedCards.includes(index)) return;

    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    // 选满3张后，跳转到解读页
    if (newSelected.length === 3) {
      const cards = drawTarotCards(3);
      router.push(`/reading?cards=${encodeURIComponent(JSON.stringify(cards))}&question=${encodeURIComponent(question)}&category=${category}`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-10">Choose 3 Cards</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            onClick={() => handleSelect(i)}
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-[120px] h-[180px] bg-gradient-to-br from-purple-800 to-indigo-900 rounded-xl shadow-lg flex items-center justify-center cursor-pointer text-4xl ${
              selectedCards.includes(i) ? "ring-4 ring-purple-400" : ""
            }`}
          >
            🂠
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-gray-400">Selected: {selectedCards.length} / 3</p>
    </div>
  );
}