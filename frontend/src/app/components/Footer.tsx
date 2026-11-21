import React from "react";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterGroup {
  title: string;
  links: FooterLink[];
}

const FOOTER_GROUPS: FooterGroup[] = [
  {
    title: "Learn",
    links: [
      { label: "Courses", href: "#courses" },
      { label: "News & insights", href: "#insights" },
      { label: "Subscriptions", href: "#pricing" },
      { label: "Community", href: "#community" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Support", href: "#support" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "#privacy" },
      { label: "Terms of service", href: "#terms" },
      { label: "Cookie policy", href: "#cookies" },
    ],
  },
  {
    title: "Follow us",
    links: [
      { label: "YouTube", href: "#youtube" },
      { label: "X / Twitter", href: "#twitter" },
      { label: "LinkedIn", href: "#linkedin" },
      { label: "Telegram", href: "#telegram" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0D1E] text-slate-300">
      {/* Top Indigo/Purple Accent Strip[cite: 10, 11] */}
      <div className="h-6 w-full bg-gradient-to-r from-[#43248A] via-[#5329A8] to-[#3B1E7A]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Main Footer Grid[cite: 10, 11] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
          {/* Brand & Tagline Column[cite: 10, 11] */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                ₿
              </div>
              <span className="text-xl font-bold tracking-tight text-indigo-400">
                CryptoLearn
              </span>
            </a>

            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              Clear, responsible crypto education for everyone, everywhere.
            </p>

            <div className="pt-2 space-y-1 text-xs font-semibold text-slate-300">
              <p>Learn Today. Understand Tomorrow.</p>
              <p>Shape the Future.</p>
            </div>
          </div>

          {/* Link Columns (2x2 on desktop to match layout)[cite: 10, 11] */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-12">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-bold text-white mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Educational Disclaimer[cite: 10, 11] */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 CryptoLearn. All rights reserved.</p>
          <p>Education, not financial advice.</p>
        </div>
      </div>
    </footer>
  );
}