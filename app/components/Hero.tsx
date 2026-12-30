"use client";

import { useEffect, useState } from "react";

const roles = [
  "Software and Security Engineer",
  "Security Researcher",
  "Open Source Contributor",
];

const data = {
  name: "Abdullahi Yunus",
  description: "I’m a Software and Security Engineer exploring the intersections of cryptography, distributed systems, and AI. I craft resilient systems, break down complex problems, and obsess over the elegant math that keeps the internet secure.",
}

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: NodeJS.Timeout;

    if (isTyping) {
      if (displayText.length < role.length) {
        timeout = setTimeout(() => {
          setDisplayText(role.substring(0, displayText.length + 1));
        }, 80);
      } else {
        timeout = setTimeout(() => setIsTyping(false), 2000);
      }
    } else {
      timeout = setTimeout(() => {
        const remainingText = displayText.slice(0, -1);
        setDisplayText(remainingText);

        if (remainingText.length === 0) {
          setCurrentRole((prev) => (prev + 1) % roles.length);
          setIsTyping(true);
        }
      }, 40);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isTyping, currentRole]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center grid-bg"
    >
      {/* Terminal window */}
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto">
          {/* Terminal header */}
          <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] border-b-0 px-4 py-3 rounded-t-lg">
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="text-[#555555] text-xs ml-4 font-mono">
              ~/abdulkbk/portfolio
            </span>
          </div>

          {/* Terminal body */}
          <div className="bg-[#0d0d0d] border border-[#2a2a2a] border-t-0 p-6 md:p-8 rounded-b-lg">
            {/* Greeting line */}
            <div className="mb-4">
              <span className="text-[#00ff9f]">→</span>
              <span className="text-[#8a8a8a] ml-2">whoami</span>
            </div>

            {/* Name */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 text-[#e0e0e0]">
              {data.name}
            </h1>

            {/* Dynamic role */}
            <div className="flex items-center gap-2 mb-8 text-lg md:text-xl">
              <span className="text-[#ff0090]">&gt;</span>
              <span className="text-[#00d4ff]">{displayText}</span>
              <span className="animate-pulse text-[#00d4ff]">▊</span>
            </div>

            {/* Description */}
            <p className="text-[#8a8a8a] text-sm md:text-base leading-relaxed mb-8 max-w-xl">
              {data.description}
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="cyber-btn">
                <span className="text-[#00ff9f]">[</span>
                view_projects
                <span className="text-[#00ff9f]">]</span>
              </a>
              <a href="#contact" className="cyber-btn cyber-btn-secondary">
                <span className="text-[#ffb800]">[</span>
                contact_me
                <span className="text-[#ffb800]">]</span>
              </a>
            </div>

            {/* Terminal prompt line */}
            <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
              <span className="text-[#8a8a8a] text-xs">
                <span className="text-[#00ff9f]">guest@portfolio</span>
                <span className="text-[#555555]">:</span>
                <span className="text-[#00d4ff]">~</span>
                <span className="text-[#555555]">$</span>
                <span className="ml-2 animate-pulse">_</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-px h-32 bg-linear-to-b from-[#00d4ff] to-transparent opacity-20" />
        <div className="absolute top-1/3 right-20 w-px h-48 bg-linear-to-b from-[#ff0090] to-transparent opacity-20" />
        <div className="absolute bottom-1/4 left-1/4 w-32 h-px bg-linear-to-r from-[#00d4ff] to-transparent opacity-20" />
      </div>
    </section>
  );
}
