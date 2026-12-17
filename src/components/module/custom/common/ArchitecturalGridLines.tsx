import React from "react";

/**
 * Ultra-subtle vertical editorial grid lines aligned with the max-w-7xl container
 * for light/white homepage sections.
 */
export default function ArchitecturalGridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid h-full max-w-7xl grid-cols-2 border-x border-slate-900/[0.04] lg:grid-cols-4">
        <div className="border-r border-slate-900/[0.04]" />
        <div className="hidden border-r border-slate-900/[0.04] lg:block" />
        <div className="hidden border-r border-slate-900/[0.04] lg:block" />
        <div />
      </div>
    </div>
  );
}
