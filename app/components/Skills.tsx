"use client";

import { useState } from "react";

const skillCategories = [
  {
    id: "languages",
    name: "Languages",
    icon: "</>",
    skills: ["TypeScript", "JavaScript", "Python", "Go", "Rust"],
  },
  {
    id: "frontend",
    name: "Frontend",
    icon: "[ ]",
    skills: ["React", "Next.js", "TailwindCSS", "Vue.js", "HTML/CSS"],
  },
  {
    id: "backend",
    name: "Backend",
    icon: "{ }",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"],
  },
  {
    id: "tools",
    name: "Tools & DevOps",
    icon: "$ _",
    skills: ["Git", "Docker", "Linux", "AWS", "CI/CD"],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("languages");

  const currentCategory = skillCategories.find(
    (cat) => cat.id === activeCategory,
  );

  return (
    <section id="skills" className="section bg-[#1a1a1a]">
      <div className="container">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[#00ff9f] text-sm font-mono">
            // 02. skills
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-[#e0e0e0]">
            <span className="text-[#00d4ff]">$</span> ls ./skills/
          </h2>
          <hr className="cyber-divider max-w-xs" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Category tabs */}
          <div className="lg:col-span-1">
            <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-4">
              <div className="text-xs text-[#555555] mb-4 font-mono">
                SELECT CATEGORY:
              </div>
              <div className="space-y-2">
                {skillCategories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full text-left px-4 py-3 font-mono text-sm transition-all duration-300 border ${
                      activeCategory === category.id
                        ? "bg-[#1a1a1a] border-[#00d4ff] text-[#00d4ff]"
                        : "bg-transparent border-[#2a2a2a] text-[#8a8a8a] hover:border-[#555555] hover:text-[#e0e0e0]"
                    }`}
                  >
                    <span className="text-[#00ff9f] mr-2">{category.icon}</span>
                    {category.name}
                    {activeCategory === category.id && (
                      <span className="float-right text-[#00d4ff]">←</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills display */}
          <div className="lg:col-span-2">
            <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-6">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#2a2a2a]">
                <span className="text-[#00ff9f]">&gt;</span>
                <span className="text-[#8a8a8a] text-sm">
                  analyzing {currentCategory?.name.toLowerCase()}...
                </span>
                <span className="text-[#00d4ff] animate-pulse">▊</span>
              </div>

              {/* Skills list */}
              <div className="grid grid-cols-2 gap-3">
                {currentCategory?.skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00d4ff] transition-colors"
                  >
                    <span className="text-[#555555] text-xs font-mono">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span className="font-mono text-sm text-[#e0e0e0]">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-[#2a2a2a] flex items-center justify-between">
                <span className="text-xs text-[#555555] font-mono">
                  <span className="text-[#00ff9f]">→</span> technologies I work
                  with
                </span>
                <span className="text-xs text-[#00ff9f] font-mono">
                  {currentCategory?.skills.length} items loaded
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
