const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/abdulkbk",
    handle: "@abdulkbk",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/abdulkbk",
    handle: "/in/abdulkbk",
  },
  {
    name: "X",
    url: "https://x.com/Thevelopher",
    handle: "@Thevelopher",
  },
  {
    name: "Email",
    url: "mailto:abdoollahikbk@gmail.com",
    handle: "abdoollahikbk",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section bg-[#1a1a1a]">
      <div className="container">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[#00ff9f] text-sm font-mono">
            // 04. contact
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-[#e0e0e0]">
            <span className="text-[#00d4ff]">$</span> ./connect.sh
          </h2>
          <hr className="cyber-divider max-w-xs" />
        </div>

        <div className="max-w-xl mx-auto">
          <div className="mb-8">
            <p className="text-[#8a8a8a] leading-relaxed">
              <span className="text-[#00ff9f]">&gt;</span> Got a project in
              mind? Let&apos;s talk about it. I&apos;m always open to
              discussing new opportunities, interesting projects, or just
              having a chat about technology.
            </p>
          </div>

          <div className="space-y-4">
            <div className="text-xs text-[#555555] font-mono uppercase tracking-wider mb-4">
              <span className="text-[#00d4ff]">$</span> cat ./links.txt
            </div>

            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 bg-[#0d0d0d] border border-[#2a2a2a] hover:border-[#00d4ff] transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[#ff0090] group-hover:text-[#00d4ff] transition-colors">
                    ◆
                  </span>
                  <span className="text-[#e0e0e0] font-mono text-sm">
                    {link.name}
                  </span>
                </div>
                <span className="text-[#8a8a8a] text-xs font-mono group-hover:text-[#00d4ff] transition-colors">
                  {link.handle}
                </span>
              </a>
            ))}
          </div>

          {/* Response time indicator */}
          <div className="mt-8 p-4 bg-[#0d0d0d] border border-[#2a2a2a]">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-[#00ff9f] rounded-full animate-pulse" />
              <span className="text-xs text-[#555555] font-mono">
                avg. response time:{" "}
                <span className="text-[#00ff9f]">&lt; 24 hours</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
