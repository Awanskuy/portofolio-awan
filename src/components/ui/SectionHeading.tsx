import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}

/**
 * Consistent editorial heading for content sections:
 * mono index + label, large display title, optional intro copy.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
}: SectionHeadingProps) {
  return (
    <header className="mb-12 flex flex-col gap-4 sm:mb-16">
      <p className="section-index">
        {index} <span className="text-glow/70">/</span> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="max-w-xl text-base leading-relaxed text-white/55">
          {children}
        </p>
      ) : null}
      <span
        className="mt-2 h-px w-24 bg-gradient-to-r from-electric to-glow"
        aria-hidden="true"
      />
    </header>
  );
}
