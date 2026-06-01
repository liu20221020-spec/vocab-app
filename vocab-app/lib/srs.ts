// SM-2 Spaced Repetition Algorithm
export interface ReviewCard {
  id: string;
  sentence: string;
  word: string;
  wordTranslation: string;
  sentenceTranslation: string;
  createdAt: number;
  // SRS fields
  dueDate: number;
  interval: number;
  easeFactor: number;
  repetitions: number;
}

export function createCard(
  sentence: string,
  word: string,
  wordTranslation: string,
  sentenceTranslation: string
): ReviewCard {
  return {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    sentence,
    word,
    wordTranslation,
    sentenceTranslation,
    createdAt: Date.now(),
    dueDate: Date.now(),
    interval: 1,
    easeFactor: 2.5,
    repetitions: 0,
  };
}

// grade: 0=完全不记得, 1=记得一点, 2=记得, 3=轻松记得
export function updateCard(card: ReviewCard, grade: 0 | 1 | 2 | 3): ReviewCard {
  let { interval, easeFactor, repetitions } = card;

  if (grade < 2) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  }

  easeFactor = Math.max(1.3, easeFactor + 0.1 - (3 - grade) * (0.08 + (3 - grade) * 0.02));

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    dueDate: Date.now() + interval * 24 * 60 * 60 * 1000,
  };
}

export function isDue(card: ReviewCard): boolean {
  return card.dueDate <= Date.now();
}
