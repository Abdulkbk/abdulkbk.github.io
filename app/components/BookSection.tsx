"use client";

import { useState } from "react";

type BookStatus = "reading" | "completed" | "queued";

interface Book {
  id: number;
  title: string;
  author: string;
  status: BookStatus;
  tags: string[];
  note?: string;
}

const statusConfig: Record<
  BookStatus,
  { label: string; color: string; border: string }
> = {
  reading: {
    label: "reading",
    color: "text-[#00d4ff]",
    border: "border-[#00d4ff]",
  },
  completed: {
    label: "completed",
    color: "text-[#00ff9f]",
    border: "border-[#00ff9f]",
  },
  queued: {
    label: "queued",
    color: "text-[#ffb800]",
    border: "border-[#ffb800]",
  },
};

const INITIAL_COUNT = 3;

export default function BookSection({
  title,
  books,
}: {
  title: string;
  books: Book[];
}) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const hasMore = visibleCount < books.length;
  const visibleBooks = books.slice(0, visibleCount);

  return (
    <section className="mb-12">
      <h2 className="text-lg font-bold text-[#e0e0e0] font-mono mb-6">
        <span className="text-[#ff0090]">&gt;</span> {title}
      </h2>

      <div className="space-y-4">
        {visibleBooks.map((book) => {
          const status = statusConfig[book.status];
          return (
            <div
              key={book.id}
              className="group bg-[#0d0d0d] border border-[#2a2a2a] hover:border-[#00d4ff] transition-all duration-300 p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[#e0e0e0] font-mono text-base font-semibold group-hover:text-[#00d4ff] transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-[#555555] text-sm font-mono mt-1">
                    by {book.author}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 border font-mono shrink-0 ${status.color} ${status.border}`}
                >
                  {status.label}
                </span>
              </div>

              {book.note && (
                <p className="text-[#8a8a8a] text-sm mt-3 leading-relaxed">
                  <span className="text-[#00ff9f]">→</span> {book.note}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mt-3">
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 bg-[#1a1a1a] border border-[#2a2a2a] text-[#8a8a8a] font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {hasMore && (
        <button
          onClick={() => setVisibleCount((c) => c + INITIAL_COUNT)}
          className="cyber-btn mt-6"
        >
          <span className="text-[#00ff9f]">[</span>
          load_more ({books.length - visibleCount} remaining)
          <span className="text-[#00ff9f]">]</span>
        </button>
      )}
    </section>
  );
}
