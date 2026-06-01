import { ReviewCard } from "./srs";

const KEY = "vocab_cards";

export function loadCards(): ReviewCard[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function saveCards(cards: ReviewCard[]) {
  localStorage.setItem(KEY, JSON.stringify(cards));
}

export function addCard(card: ReviewCard) {
  const cards = loadCards();
  saveCards([card, ...cards]);
}

export function updateCard(updated: ReviewCard) {
  const cards = loadCards().map((c) => (c.id === updated.id ? updated : c));
  saveCards(cards);
}

export function deleteCard(id: string) {
  saveCards(loadCards().filter((c) => c.id !== id));
}

export function exportCards(): string {
  return JSON.stringify(loadCards(), null, 2);
}

export function importCards(json: string) {
  const cards = JSON.parse(json);
  saveCards(cards);
}
