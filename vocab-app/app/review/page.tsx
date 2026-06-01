"use client";

import { useState, useEffect } from "react";
import { ReviewCard, isDue, updateCard as srsUpdate } from "@/lib/srs";
import { loadCards, updateCard } from "@/lib/storage";
import Link from "next/link";

type Mode = "blank" | "cn2en";
type Phase = "question" | "answer";

export default function ReviewPage() {
  const [cards, setCards] = useState<ReviewCard[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("question");
  const [mode, setMode] = useState<Mode>("blank");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const due = loadCards().filter(isDue);
    setCards(due);
    setDone(due.length === 0);
  }, []);

  const card = cards[index];

  function handleGrade(grade: 0 | 1 | 2 | 3) {
    const updated = srsUpdate(card, grade);
    updateCard(updated);
    const next = index + 1;
    if (next >= cards.length) {
      setDone(true);
    } else {
      setIndex(next);
      setPhase("question");
    }
  }

  function highlightWord(sentence: string, word: string) {
    const regex = new RegExp(`(${word})`, "gi");
    const parts = sentence.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-amber-200 text-stone-900 font-semibold px-0.5 rounded">
          {"_".repeat(part.length)}
        </span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  }

  if (done) {
    return (
      <div className="text-center py-20 space-y-4">
        <div className="text-5xl">🎉</div>
        <h2 className="text-2xl font-bold text-stone-800">今日复习完成！</h2>
        <p className="text-stone-500">继续保持，明天还有新的复习任务。</p>
        <Link
          href="/"
          className="inline-block mt-4 bg-stone-800 text-white rounded-lg px-6 py-2.5 text-sm font-medium hover:bg-stone-700"
        >
          添加新单词
        </Link>
      </div>
    );
  }

  if (!card) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-800">复习</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setMode("blank")}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              mode === "blank"
                ? "bg-stone-800 text-white border-stone-800"
                : "text-stone-600 border-stone-200 hover:border-stone-400"
            }`}
          >
            看句填词
          </button>
          <button
            onClick={() => setMode("cn2en")}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              mode === "cn2en"
                ? "bg-stone-800 text-white border-stone-800"
                : "text-stone-600 border-stone-200 hover:border-stone-400"
            }`}
          >
            中译英
          </button>
        </div>
      </div>

      <div className="text-xs text-stone-400">
        {index + 1} / {cards.length}
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-5 min-h-[280px]">
        {mode === "blank" ? (
          <>
            <div>
              <p className="text-xs text-stone-400 mb-2">在句子中找到这个词：</p>
              <p className="text-base text-stone-700 leading-8">
                {phase === "question"
                  ? highlightWord(card.sentence, card.word)
                  : card.sentence}
              </p>
            </div>
            {phase === "answer" && (
              <div className="pt-2 border-t border-stone-100">
                <p className="text-2xl font-bold text-stone-800">{card.word}</p>
                <p className="text-stone-500 mt-1">{card.wordTranslation}</p>
                <p className="text-sm text-stone-400 mt-2">{card.sentenceTranslation}</p>
              </div>
            )}
          </>
        ) : (
          <>
            <div>
              <p className="text-xs text-stone-400 mb-2">这个中文对应的英文单词是：</p>
              <p className="text-2xl font-bold text-stone-700">{card.wordTranslation}</p>
              <p className="text-sm text-stone-400 mt-2">{card.sentenceTranslation}</p>
            </div>
            {phase === "answer" && (
              <div className="pt-2 border-t border-stone-100">
                <p className="text-2xl font-bold text-amber-600">{card.word}</p>
                <p className="text-sm text-stone-500 mt-2 leading-7">{card.sentence}</p>
              </div>
            )}
          </>
        )}
      </div>

      {phase === "question" ? (
        <button
          onClick={() => setPhase("answer")}
          className="w-full bg-stone-800 text-white rounded-xl py-3 font-medium hover:bg-stone-700 transition-colors"
        >
          显示答案
        </button>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-stone-400 text-center">你记得吗？</p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { grade: 0, label: "完全不记得", color: "bg-red-50 text-red-600 border-red-200 hover:bg-red-100" },
              { grade: 1, label: "有点印象", color: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100" },
              { grade: 2, label: "记得", color: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100" },
              { grade: 3, label: "很熟悉", color: "bg-green-50 text-green-600 border-green-200 hover:bg-green-100" },
            ].map(({ grade, label, color }) => (
              <button
                key={grade}
                onClick={() => handleGrade(grade as 0 | 1 | 2 | 3)}
                className={`border rounded-xl py-3 text-xs font-medium transition-colors ${color}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
