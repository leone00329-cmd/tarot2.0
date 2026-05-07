import { majorArcanaCards, type TarotCard } from "../data/tarot";

export type DrawnTarotCard = {
  card: TarotCard;
  reversed: boolean;
};

function shuffleCards(cards: TarotCard[]): TarotCard[] {
  const shuffled = [...cards];

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function drawTarotCards(count = 1): DrawnTarotCard[] {
  if (!Number.isInteger(count) || count < 1) {
    throw new Error("count must be an integer greater than 0.");
  }

  if (count > majorArcanaCards.length) {
    throw new Error(
      `count cannot exceed ${majorArcanaCards.length} (deck size).`,
    );
  }

  const picked = shuffleCards(majorArcanaCards).slice(0, count);

  return picked.map((card) => ({
    card,
    reversed: Math.random() < 0.5,
  }));
}

export function drawOneTarotCard(): DrawnTarotCard {
  return drawTarotCards(1)[0];
}
