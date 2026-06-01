"use client";

import { useState, useEffect } from "react";
import { ReviewCard } from "@/lib/srs";
import { loadCards, deleteCard, exportCards, importCards } from "@/lib/storage";

export default function WordsPage() {
  const [cards, setCards] = useState<ReviewCard[]>([]);
  const [search, setSearch] = useState("");

  function reload() {
    setCards(loadCards());
  }

  useEffect(() => { reload(); }, []);

  const filtered = cards.filter(
    (c) =>
      c.word.toLowerCase().includes(search.toLowerCase()) ||
      c.wordTranslation.includes(search)
  );

  function handleDelete(id: string) {
    deleteCard(id);
    reload();
  }

  function handleExport() {
    const blob = new Blob([exportCards()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vocab-backup.json";
    a.click();
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        importCards(ev.target?.result as string);
        reload();
      } catch {
        alert("文件格式错误");
      }
    };
    reader.readAsText(file);
  }

  function dueLabel(card: ReviewCard) {
    const diff = card.dueDate - Date.now();
    if (diff <= 0) return <span className="text-amber-500 text-xs">今天复习</span>;
    const days = Math.ceil(diff / 86400000);
    return <span className="text-stone-400 text-xs">{days} 天后</span>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-stone-800">词库 ({cards.length})</h1>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            className="text-xs px-3 py-1.5 border border-stone-200 rounded-full text-stone-600 hover:border-stone-400 transition-colors"
          >
            导出备份
          </button>
          <label className="text-xs px-3 py-1.5 border border-stone-200 rounded-full text-stone-600 hover:border-stone-400 transition-colors cursor-pointer">
            导入
            <input type="file" accept=".json" className="hidden" onChange={handleImport} />
          </label>
        </div>
      </div>

      <input
        type="text"
        placeholder="搜索单词或释义..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-stone-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400 bg-white"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-stone-400">
          {cards.length === 0 ? "还没有单词，去添加第一个吧！" : "没有找到匹配的单词"}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="bg-white border border-stone-200 rounded-xl px-4 py-3 flex items-start justify-between gap-3"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-800">{card.word}</span>
                  <span className="text-stone-400 text-sm">{card.wordTranslation}</span>
                </div>
                <p className="text-xs text-stone-400 mt-1 truncate">{card.sentence}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {dueLabel(card)}
                <button
                  onClick={() => handleDelete(card.id)}
                  className="text-stone-300 hover:text-red-400 transition-colors text-xs"
                >
                  删除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
