"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

type ReadingData = {
  overall: string;
  past: string;
  present: string;
  future: string;
  guidance: string;
};

export default function ReadingPage() {
  const searchParams = useSearchParams();
  const question = searchParams.get("question") || "";
  const category = searchParams.get("category") || "";
  const cards = JSON.parse(searchParams.get("cards") || "[]");

  const [reading, setReading] = useState<ReadingData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReading = async () => {
      try {
        const res = await fetch("/api/reading", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, category, spreadType: "3-card", cards }),
        });
        const data = await res.json();
        setReading(data);
      } catch (error) {
        console.error("Failed to fetch reading:", error);
        setReading({
          overall: "Something went wrong, but don't worry.",
          past: "",
          present: "",
          future: "",
          guidance: "Please try again later.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchReading();
  }, [question, category, cards]);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl bg-gray-900/80 p-8 rounded-xl shadow-lg border border-purple-700"
      >
        <h1 className="text-3xl font-bold text-center mb-6">Your Tarot Reading ✨</h1>

        {loading ? (
          <div className="text-center">
            <p className="text-purple-300">The cards are revealing their wisdom...</p>
          </div>
        ) : reading && (
          <div className="space-y-4">
            <p className="text-purple-300 text-lg">{reading.overall}</p>
            <div className="border-t border-gray-700 pt-4">
              <h3 className="font-semibold text-purple-400">Past Influence</h3>
              <p className="text-gray-200">{reading.past}</p>
            </div>
            <div>
              <h3 className="font-semibold text-purple-400">Present Energy</h3>
              <p className="text-gray-200">{reading.present}</p>
            </div>
            <div>
              <h3 className="font-semibold text-purple-400">Future Guidance</h3>
              <p className="text-gray-200">{reading.future}</p>
            </div>
            <div className="border-t border-gray-700 pt-4">
              <h3 className="font-semibold text-purple-400">Advice</h3>
              <p className="text-gray-200">{reading.guidance}</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}