import React from 'react';
import { motion } from 'framer-motion';
import htm from 'https://esm.sh/htm@3.1.1';

const html = htm.bind(React.createElement);
const links = ['Features', 'Testimonials', 'Pricing', 'FAQ'];

export default function Navbar() {
  return html`<${motion.header}
    initial=${{ y: -20, opacity: 0 }}
    animate=${{ y: 0, opacity: 1 }}
    transition=${{ duration: 0.5 }}
    className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur"
  >
    <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
      <a href="#hero" className="text-lg font-bold tracking-tight text-white">HindiAI<span className="text-violet-400">.academy</span></a>
      <ul className="hidden items-center gap-6 md:flex">
        ${links.map((link) => html`<li key=${link}><a href=${`#${link.toLowerCase()}`} className="text-sm text-slate-300 transition hover:text-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-400">${link}</a></li>`)}
      </ul>
      <a href="#cta" className="rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-300">Join Now</a>
    </nav>
  <//>`;
}
