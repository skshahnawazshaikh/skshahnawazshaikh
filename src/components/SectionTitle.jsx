import React from 'react';
import htm from 'https://esm.sh/htm@3.1.1';

const html = htm.bind(React.createElement);

export default function SectionTitle({ overline, title, subtitle }) {
  return html`<div className="mx-auto mb-12 max-w-3xl text-center">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">${overline}</p>
    <h2 className="text-3xl font-bold text-white sm:text-4xl">${title}</h2>
    <p className="mt-4 text-slate-300">${subtitle}</p>
  </div>`;
}
