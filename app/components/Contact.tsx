"use client";

import { useState } from "react";

const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/abdulkbk",
    handle: "@abdulkbk",
  },
  {
    name: "LinkedIn",
    url: "#",
    handle: "/in/abdulkbk",
  },
  {
    name: "Twitter",
    url: "#",
    handle: "@abdulkbk",
  },
  {
    name: "Email",
    url: "mailto:hello@abdulkbk.dev",
    handle: "hello@abdulkbk.dev",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setSubmitted(false), 5000);
  };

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

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact form */}
          <div className="bg-[#0d0d0d] border border-[#2a2a2a] p-6">
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#2a2a2a]">
              <div className="flex gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="text-[#555555] text-xs ml-2">
                message_form.sh
              </span>
            </div>

            {submitted ? (
              <div className="text-center py-12">
                <div className="text-[#00ff9f] text-4xl mb-4">✓</div>
                <p className="text-[#00ff9f] font-mono">
                  Message sent successfully!
                </p>
                <p className="text-[#555555] text-sm mt-2">
                  I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name field */}
                <div>
                  <label className="block text-xs text-[#555555] mb-2 font-mono uppercase tracking-wider">
                    <span className="text-[#00ff9f]">$</span> name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-3 text-[#e0e0e0] font-mono text-sm focus:border-[#00d4ff] focus:outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email field */}
                <div>
                  <label className="block text-xs text-[#555555] mb-2 font-mono uppercase tracking-wider">
                    <span className="text-[#00ff9f]">$</span> email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-3 text-[#e0e0e0] font-mono text-sm focus:border-[#00d4ff] focus:outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label className="block text-xs text-[#555555] mb-2 font-mono uppercase tracking-wider">
                    <span className="text-[#00ff9f]">$</span> message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#1a1a1a] border border-[#2a2a2a] px-4 py-3 text-[#e0e0e0] font-mono text-sm focus:border-[#00d4ff] focus:outline-none transition-colors resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cyber-btn w-full justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-pulse">sending</span>
                      <span className="animate-pulse">...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[#00ff9f]">→</span>
                      send_message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Social links */}
          <div>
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
      </div>
    </section>
  );
}
