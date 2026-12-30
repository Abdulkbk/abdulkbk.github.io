import type { Metadata } from "next";
import Link from "next/link";
import BookSection from "../components/BookSection";

export const metadata: Metadata = {
  title: "Books | Abdullahi Yunus",
  description:
    "Books I've read, am reading, or plan to read — mostly on cryptography, distributed systems, and AI.",
};

type BookStatus = "reading" | "completed" | "queued";

interface Book {
  id: number;
  title: string;
  author: string;
  status: BookStatus;
  tags: string[];
  note?: string;
}

const books: Book[] = [
  {
    id: 1,
    title: "Influence: The Psychology of Persuasion",
    author: "Robert Cialdini",
    status: "completed",
    tags: ["Psychology", "Marketing"],
    note: "Changed how I think about influence and persuasion.",
  },
  {
    id: 2,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    status: "completed",
    tags: ["Finance", "Psychology"],
    note: "How the psychology of money influences financial decisions",
  },
  {
    id: 3,
    title: "Atomic Habits",
    author: "James Clear",
    status: "completed",
    tags: ["Productivity", "Psychology"],
    note: "Tiny changes, remarkable results.",
  },
  {
    id: 4,
    title: "Hands-On Machine Learning",
    author: "Aurélien Géron",
    status: "completed",
    tags: ["AI", "ML", "Data Science"],
    note: "A practical deep-dive into modern machine learning",
  },
  {
    id: 5,
    title: "The Three-Body Problem",
    author: "Cixin Liu",
    status: "completed",
    tags: ["Sci-Fi", "Physics"],
    note: "Mind-blowing Sci-Fi novel that challenges your perception of reality.",
  },
  {
    id: 6,
    title: "Zero to One",
    author: "Peter Thiel",
    status: "completed",
    tags: ["Entrepreneurship", "Philosophy"],
    note: "A contrarian take on startups and innovation",
  },
  {
    id: 7,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    status: "completed",
    tags: ["Fiction", "Classic"],
    note: "A masterpiece of American literature",
  },
  {
    id: 8,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    status: "completed",
    tags: ["Finance", "Classic"],
    note: "It challenged my mindset about money and wealth creation.",
  },
  {
    id: 9,
    title: "Think Faster, Talk Smarter",
    author: "Matt Abrahams",
    status: "completed",
    tags: ["Psychology", "Communication"],
    note: "Simple, actionable frameworks for thinking clearly and speaking persuasively under pressure.",
  },
  {
    id: 10,
    title: "Deep Work",
    author: "Cal Newport",
    status: "completed",
    tags: ["Productivity", "Focus"],
    note: "The ability to focus without distraction on cognitively demanding tasks.",
  },
  {
    id: 11,
    title: "Do What You Are",
    author: "Paul D. Tieger",
    status: "completed",
    tags: ["Personality", "Career"],
    note: "A practical guide to discovering your natural talents and how to use them to your advantage.",
  },
  {
    id: 12,
    title: "The Nexus",
    author: "Yuval Noah Harari",
    status: "completed",
    tags: ["AI", "Future", "Philosophy"],
    note: "The book offers a provocative look at how AI and genetic engineering will reshape humanity in the 21st century.",
  },
  {
    id: 13,
    title: "The New Silk Roads",
    author: "Peter Frankopan",
    status: "completed",
    tags: ["History", "Geopolitics"],
    note: "Reorients our view of the world, placing Central Asia back at the center of global power.",
  },
  {
    id: 14,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    status: "queued",
    tags: ["Systems", "Data"],
    note: "A comprehensive guide to the design of distributed data-intensive applications.",
  },
  {
    id: 15,
    title: "The Simple Path to Wealth",
    author: "JL Collins",
    status: "completed",
    tags: ["Finance", "Investing"],
    note: "A guide to building financial independence by saving consistently, avoiding debt, and investing in low-cost index funds.",
  },
  {
    id: 16,
    title: "The Mountain Is You",
    author: "Brianna Wiest",
    status: "reading",
    tags: ["Personal Growth"],
    note: "Explores why we fall into self-sabotaging patterns and how understanding the emotions behind them can help us change.",
  },
  {
    id: 17,
    title: "The Dawn of Everything",
    author: "David Graeber and David Wengrow",
    status: "reading",
    tags: ["History", "Anthropology"],
    note: "An archaeological and anthropological look at how early societies organized themselves, challenging the idea that farming and cities inevitably led to hierarchy.",
  },
  {
    id: 18,
    title: "Range",
    author: "David Epstein",
    status: "queued",
    tags: ["Learning", "Career"],
    note: "Explores how trying different pursuits and drawing on a broad set of skills can help people solve unfamiliar problems.",
  },
];

export default function BooksPage() {
  const reading = books.filter((b) => b.status === "reading").reverse();
  const completed = books.filter((b) => b.status === "completed").reverse();
  const queued = books.filter((b) => b.status === "queued").reverse();

  return (
    <>
      {/* Minimal nav for sub-pages */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-sm border-b border-[#2a2a2a]">
        <nav className="container flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="text-lg md:text-xl font-bold tracking-wider hover:text-[#00d4ff] transition-colors"
          >
            <span className="text-[#00d4ff]">&lt;</span>
            <span className="text-[#e0e0e0]">abdulkbk</span>
            <span className="text-[#00d4ff]">/&gt;</span>
          </Link>
          <Link
            href="/"
            className="text-sm text-[#8a8a8a] hover:text-[#00d4ff] transition-colors font-mono"
          >
            <span className="text-[#00ff9f] mr-1">$</span>
            cd ~
          </Link>
        </nav>
      </header>

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Page header */}
          <div className="mb-12">
            <span className="text-[#00ff9f] text-sm font-mono">
              {"// bookshelf"}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 text-[#e0e0e0]">
              <span className="text-[#00d4ff]">$</span> cat ./books.log
            </h1>
            <hr className="cyber-divider max-w-xs" />
            <p className="text-[#8a8a8a] mt-4 max-w-lg leading-relaxed">
              <span className="text-[#00ff9f]">&gt;</span> Books that shaped how
              I think about systems, security, and intelligence.
            </p>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-6 mb-12 p-4 bg-[#0d0d0d] border border-[#2a2a2a] font-mono text-sm">
            <div>
              <span className="text-[#555555]">total:</span>{" "}
              <span className="text-[#e0e0e0]">{books.length}</span>
            </div>
            <div>
              <span className="text-[#555555]">reading:</span>{" "}
              <span className="text-[#00d4ff]">{reading.length}</span>
            </div>
            <div>
              <span className="text-[#555555]">completed:</span>{" "}
              <span className="text-[#00ff9f]">{completed.length}</span>
            </div>
            <div>
              <span className="text-[#555555]">queued:</span>{" "}
              <span className="text-[#ffb800]">{queued.length}</span>
            </div>
          </div>

          {/* Currently reading */}
          {reading.length > 0 && (
            <BookSection title="currently_reading" books={reading} />
          )}

          {/* Queued */}
          {queued.length > 0 && <BookSection title="up_next" books={queued} />}

          {/* Completed */}
          {completed.length > 0 && (
            <BookSection title="completed" books={completed} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0d0d0d] border-t border-[#2a2a2a] py-8">
        <div className="container text-center">
          <p className="text-[#555555] text-xs font-mono">
            <span className="text-[#00ff9f]">$</span> echo &quot;end of reading
            list&quot;
            <span className="animate-pulse ml-1 text-[#00d4ff]">_</span>
          </p>
        </div>
      </footer>
    </>
  );
}
