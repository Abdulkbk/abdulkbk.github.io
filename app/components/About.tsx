export default function About() {
  return (
    <section id="about" className="section bg-[#0d0d0d]">
      <div className="container">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[#00ff9f] text-sm font-mono">
            {"// 01. about_me"}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-[#e0e0e0]">
            <span className="text-[#00d4ff]">$</span> cat ./about.txt
          </h2>
          <hr className="cyber-divider max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text content */}
          <div className="space-y-6">
            <div className="cyber-card">
              <p className="text-[#8a8a8a] leading-relaxed">
                <span className="text-[#00ff9f]">&gt;</span> I&apos;m
                Abdullahi — I got hooked on programming the moment I
                understood how a hash function works. Now I build software
                across the stack, but what really drives me is cryptography,
                consensus protocols, and making machines reason.
              </p>
            </div>

            <div className="cyber-card">
              <p className="text-[#8a8a8a] leading-relaxed">
                <span className="text-[#00ff9f]">&gt;</span> When I&apos;m not
                coding, you&apos;ll find me reading books, gymming, or sleeping
                lol.
              </p>
            </div>
          </div>

          {/* Stats/Info panel */}
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] p-6">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 bg-[#00ff9f] rounded-full animate-pulse" />
              <span className="text-xs text-[#555555] font-mono uppercase tracking-wider">
                system status: active
              </span>
            </div>

            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between border-b border-[#2a2a2a] pb-3">
                <span className="text-[#555555]">location:</span>
                <span className="text-[#e0e0e0]">Global</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#2a2a2a] pb-3">
                <span className="text-[#555555]">focus:</span>
                <span className="text-right text-[#00d4ff]">
                  Software and Security Engineer
                </span>
              </div>
              <div className="flex justify-between border-b border-[#2a2a2a] pb-3">
                <span className="text-[#555555]">domains:</span>
                <span className="text-[#ff0090]">Cryptography, Distributed Systems, and AI</span>
              </div>
              <div className="flex justify-between border-b border-[#2a2a2a] pb-3">
                <span className="text-[#555555]">open to work:</span>
                <span className="text-[#00ff9f]">Yes, if it interesting</span>
              </div>
            </div>

            {/* Download resume button */}
            <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
              <a href="#" className="cyber-btn w-full justify-center text-xs">
                <span className="text-[#00ff9f]">↓</span>
                download_resume.pdf
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
