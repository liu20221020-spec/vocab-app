"use client";

import { useState } from "react";
import { translate } from "@/lib/translate";
import { createCard } from "@/lib/srs";
import { addCard } from "@/lib/storage";

export default function AddPage() {
  const [sentence, setSentence] = useState("");
  const [selectedWord, setSelectedWord] = useState("");
  const [wordTranslation, setWordTranslation] = useState("");
  const [sentenceTranslation, setSentenceTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tokens, setTokens] = useState<string[]>([]);

  function tokenize(text: string) {
    // split preserving spaces and punctuation
    return text.match(/[\w']+|[^\w\s]/g) || [];
  }

  function handleSentenceChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const val = e.target.value;
    setSentence(val);
    setTokens(tokenize(val));
    setSelectedWord("");
    setWordTranslation("");
    setSentenceTranslation("");
    setSaved(false);
  }

  async function handleWordClick(word: string) {
    if (!/[a-zA-Z]/.test(word)) return;
    setSelectedWord(word);
    setWordTranslation("");
    setSentenceTranslation("");
    setSaved(false);
    setLoading(true);
    try {
      const [wt, st] = await Promise.all([
        translate(word),
        translate(sentence),
      ]);
      setWordTranslation(wt);
      setSentenceTranslation(st);
    } finally {
      setLoading(false);
    }
  }

  function handleSave() {
    if (!selectedWord || !wordTranslation) return;
    const card = createCard(sentence, selectedWord, wordTranslation, sentenceTranslation);
    addCard(card);
    setSaved(true);
    setSentence("");
    setTokens([]);
    setSelectedWord("");
    setWordTranslation("");
    setSentenceTranslation("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-800">添加生词</h1>
        <p className="text-stone-500 text-sm mt-1">粘贴原文句子，点击你想记住的单词</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-stone-700">原文句子</label>
        <textarea
          className="w-full border border-stone-200 rounded-xl p-4 text-stone-800 text-base resize-none focus:outline-none focus:ring-2 focus:ring-stone-400 bg-white"
          rows={4}
          placeholder="粘贴你遇到的英文句子..."
          value={sentence}
          onChange={handleSentenceChange}
        />
      </div>

      {tokens.length > 0 && (
        <div className="bg-white border border-stone-200 rounded-xl p-4">
          <p className="text-xs text-stone-400 mb-3">点击要记忆的单词：</p>
          <p className="text-base leading-8">
            {tokens.map((token, i) => (
              /[a-zA-Z]/.test(token) ? (
                <button
                  key={i}
                  onClick={() => handleWordClick(token)}
                  className={`px-0.5 rounded transition-colors ${
                    token.toLowerCase() === selectedWord.toLowerCase()
                      ? "bg-amber-300 text-stone-900 font-semibold"
                      : "hover:bg-stone-100 text-stone-800"
                  }`}
                >
                  {token}
                </button>
              ) : (
                <span key={i} className="text-stone-400">{token}</span>
              )
            ))}
          </p>
        </div>
      )}

      {loading && (
        <div className="text-center text-stone-400 py-4">翻译中...</div>
      )}

      {wordTranslation && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 space-y-3">
          <div>
            <span className="text-xs text-amber-600 font-medium uppercase tracking-wide">单词</span>
            <p className="text-xl font-bold text-stone-800 mt-1">
              {selectedWord}
              <span className="text-base font-normal text-stone-500 ml-3">{wordTranslation}</span>
            </p>
          </div>
          {sentenceTranslation && (
            <div>
              <span className="text-xs text-amber-600 font-medium uppercase tracking-wide">原句译文</span>
              <p className="text-sm text-stone-600 mt-1">{sentenceTranslation}</p>
            </div>
          )}
          <button
            onClick={handleSave}
            className="w-full bg-stone-800 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-stone-700 transition-colors"
          >
            加入单词本
          </button>
        </div>
      )}

      {saved && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
          已保存！明天会安排复习。
        </div>
      )}
    </div>
  );
}
