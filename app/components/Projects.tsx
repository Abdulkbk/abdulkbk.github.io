const projects = [
  {
    id: 1,
    title: "Aurora",
    description:
      "A CLI tool for building custom Docker images from GitHub PRs and forks for Lightning Polar. Makes it easy for code reviewers to test proposed changes without manually cloning repos or dealing with complex build setups.",
    tags: ["Go", "Docker"],
    github: "https://github.com/Abdulkbk/aurora",
    live: null,
    status: "owner",
  },
  {
    id: 2,
    title: "Lightning Polar",
    description:
      "A tool for spinning up local Lightning networks for testing. As a maintainer, I integrated SimLN so developers can simulate payment activity between nodes.",
    tags: ["TypeScript", "Electron", "Docker"],
    github: "https://github.com/jamaljsr/polar",
    relatedLink: {
      label: "simln_integration",
      url: "https://github.com/jamaljsr/polar/pull/1159",
    },
    live: null,
    status: "maintainer",
  },
  {
    id: 5,
    title: "Bitcoin Eyes",
    description:
      "An interactive app I built for a BitDevs Kaduna workshop. Participants connect to a local Bitcoin Core node through Polar, run RPC commands, and inspect wallet balances and transactions.",
    tags: ["TypeScript", "React", "Bitcoin Core"],
    github: "https://github.com/Abdulkbk/bitcoin-eye",
    live: null,
    status: "owner",
  },
  {
    id: 6,
    title: "Nigerian Real Estate Price Predictor",
    description:
      "I scraped Nigerian housing listings, trained a gradient boosting model, and built a Flask app that estimates house prices from location and property features.",
    tags: ["Python", "Flask", "Machine Learning"],
    github: "https://github.com/Abdulkbk/house-price-predictor",
    relatedLink: {
      label: "data_and_notebooks",
      url: "https://github.com/Abdulkbk/Nigerian-Real-Estate-Project",
    },
    live: null,
    status: "owner",
  },
  {
    id: 3,
    title: "Lightning Network Daemon",
    description:
      "A complete Lightning Network node implementation with pluggable chain backends including btcd, bitcoind, and neutrino. I contribute to the project through PRs and code reviews.",
    tags: ["Go", "Docker", "PostgreSQL", "Cryptography"],
    github: "https://github.com/lightningnetwork/lnd",
    live: null,
    status: "contributor",
  },
  {
    id: 4,
    title: "btcwallet",
    description:
      "A Go-based daemon implementation of a Bitcoin wallet, part of the btcsuite ecosystem. I contribute to the project through code reviews and optimizing database operations and the address store.",
    tags: ["Go", "Bitcoin", "Database", "Cryptography"],
    github: "https://github.com/btcsuite/btcwallet",
    live: null,
    status: "contributor",
  },
];

const statusColors: Record<string, string> = {
  owner: "text-[#00ff9f] border-[#00ff9f]",
  maintainer: "text-[#00d4ff] border-[#00d4ff]",
  contributor: "text-[#ffb800] border-[#ffb800]",
};

export default function Projects() {
  return (
    <section id="projects" className="section bg-[#0d0d0d]">
      <div className="container">
        {/* Section header */}
        <div className="mb-12">
          <span className="text-[#00ff9f] text-sm font-mono">
            {"// 03. projects"}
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
                <div className="flex flex-wrap gap-4 pt-4 border-t border-[#2a2a2a]">
                  <a
                    href={project.github}
                    className="text-xs font-mono text-[#8a8a8a] hover:text-[#00d4ff] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#00ff9f]">[</span>
                    view_source
                    <span className="text-[#00ff9f]">]</span>
                  </a>
                  {project.relatedLink && (
                    <a
                      href={project.relatedLink.url}
                      className="text-xs font-mono text-[#8a8a8a] hover:text-[#00d4ff] transition-colors flex items-center gap-2"
                    >
                      <span className="text-[#00ff9f]">[</span>
                      {project.relatedLink.label}
                      <span className="text-[#00ff9f]">]</span>
                    </a>
                  )}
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
