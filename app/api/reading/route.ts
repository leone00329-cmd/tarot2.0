import { NextResponse } from "next/server";
import { majorArcanaCards } from "@/data/tarot";

export async function POST(req: Request) {
  try {
    const { question, category, cards } = await req.json();

    const cardDetails = cards.map((c: { cardId: string; isReversed: boolean }) => {
      const card = majorArcanaCards.find((item) => item.id === c.cardId);
      return {
        name: card?.name,
        emoji: card?.emoji,
        position: c.isReversed ? "Reversed" : "Upright",
        meaning: c.isReversed ? card?.reversedMeaning[0] : card?.uprightMeaning[0],
      };
    });

    return NextResponse.json({
      overall: "Your cards reveal a gentle message of hope and growth.",
      past: `Your past was influenced by ${cardDetails[0].name} – ${cardDetails[0].meaning}`,
      present: `Right now, you carry the energy of ${cardDetails[1].name} – ${cardDetails[1].meaning}`,
      future: `Your future holds the guidance of ${cardDetails[2].name} – ${cardDetails[2].meaning}`,
      guidance: "Trust your journey. You are exactly where you need to be."
    });

  } catch (error) {
    console.error("Error", error);
    return NextResponse.json({ 
      overall: "Safe mode reading",
      past: "Your past has prepared you.",
      present: "You are growing right now.",
      future: "Your future is bright.",
      guidance: "Trust yourself."
    }, { status: 200 });
  }
}