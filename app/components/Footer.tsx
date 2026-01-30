export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0d0d0d] border-t border-[#2a2a2a] py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <a href="#home" className="text-sm font-mono">
            <span className="text-[#00d4ff]">&lt;</span>
            <span className="text-[#e0e0e0]">abdulkbk</span>
            <span className="text-[#00d4ff]">/&gt;</span>
          </a>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-[#555555] text-xs font-mono">
              <span className="text-[#00ff9f]">/*</span> designed & built with{" "}
              <span className="text-[#ff0090]">♥</span> by abdulkbk{" "}
              <span className="text-[#00ff9f]">*/</span>
            </p>
            <p className="text-[#555555] text-xs font-mono mt-1">
              © {currentYear} - All rights reserved
            </p>
          </div>

          {/* Version */}
          <div className="text-xs font-mono text-[#555555]">
            <span className="text-[#00d4ff]">v</span>1.0.0
          </div>
        </div>

        {/* Terminal line */}
        <div className="mt-6 pt-6 border-t border-[#2a2a2a] text-center">
          <p className="text-[#555555] text-xs font-mono">
            <span className="text-[#00ff9f]">$</span> echo &quot;Thanks for
            visiting!&quot;
            <span className="animate-pulse ml-1 text-[#00d4ff]">_</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
