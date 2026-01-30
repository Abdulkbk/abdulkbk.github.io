const projects = [
  {
    id: 1,
    title: "Distributed Task Queue",
    description:
      "A high-performance distributed task queue built with Go, featuring automatic retries, dead letter queues, and real-time monitoring dashboard.",
    tags: ["Go", "Redis", "Docker", "gRPC"],
    github: "#",
    live: "#",
    status: "active",
  },
  {
    id: 2,
    title: "Lightning Network Tools",
    description:
      "Open source contribution to Lightning Network development tools. Implemented new features for node management and payment routing.",
    tags: ["TypeScript", "Bitcoin", "LND", "Node.js"],
    github: "#",
    live: null,
    status: "maintained",
  },
  {
    id: 3,
    title: "Real-time Collaboration Platform",
    description:
      "A Notion-like document editor with real-time collaboration using CRDTs for conflict resolution and WebSocket for live updates.",
    tags: ["React", "TypeScript", "PostgreSQL", "WebSocket"],
    github: "#",
    live: "#",
    status: "active",
  },
  {
    id: 4,
    title: "CLI Package Manager",
    description:
      "A fast, minimal package manager for custom development tools. Features parallel downloads and efficient dependency resolution.",
    tags: ["Rust", "CLI", "Tokio"],
    github: "#",
    live: null,
    status: "beta",
  },
];

const statusColors: Record<string, string> = {
  active: "text-[#00ff9f] border-[#00ff9f]",
  maintained: "text-[#00d4ff] border-[#00d4ff]",
  beta: "text-[#ffb800] border-[#ffb800]",
  archived: "text-[#555555] border-[#555555]",
};

export default function Projects() {
  return (
    <section id="projects" className="section bg-[#0d0d0d]">
      <div className="container">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[#00ff9f] text-sm font-mono">
            // 03. projects
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mt-2 text-[#e0e0e0]">
            <span className="text-[#00d4ff]">$</span> find ./projects -type d
          </h2>
          <hr className="cyber-divider max-w-xs" />
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article
              key={project.id}
              className="group bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#00d4ff] transition-all duration-300"
            >
              {/* Project header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#242424] border-b border-[#2a2a2a]">
                <div className="flex items-center gap-3">
                  <span className="text-[#555555] text-xs font-mono">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[#00d4ff] text-sm">◆</span>
                  <span
                    className={`text-xs px-2 py-0.5 border ${
                      statusColors[project.status]
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#555555]" />
                  <span className="w-2 h-2 rounded-full bg-[#555555]" />
                  <span className="w-2 h-2 rounded-full bg-[#00ff9f]" />
                </div>
              </div>

              {/* Project content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#e0e0e0] mb-3 group-hover:text-[#00d4ff] transition-colors">
                  <span className="text-[#ff0090] mr-2">&gt;</span>
                  {project.title}
                </h3>

                <p className="text-[#8a8a8a] text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="cyber-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-[#2a2a2a]">
                  <a
                    href={project.github}
                    className="text-xs font-mono text-[#8a8a8a] hover:text-[#00d4ff] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#00ff9f]">[</span>
                    view_source
                    <span className="text-[#00ff9f]">]</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      className="text-xs font-mono text-[#8a8a8a] hover:text-[#ff0090] transition-colors flex items-center gap-2"
                    >
                      <span className="text-[#ffb800]">[</span>
                      live_demo
                      <span className="text-[#ffb800]">]</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View more */}
        <div className="mt-12 text-center">
          <a href="#" className="cyber-btn">
            <span className="text-[#00ff9f]">↓</span>
            load_more_projects
          </a>
        </div>
      </div>
    </section>
  );
}
