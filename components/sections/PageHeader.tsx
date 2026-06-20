"use client";

type PageHeaderProps = {
  title: string;
  subtitle: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/8 bg-bg-secondary/50 pt-32 pb-16 md:pt-40 md:pb-20">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.08),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="max-w-3xl">
          <div className="mb-6 h-px w-16 bg-accent" aria-hidden="true" />
          <h1 className="text-4xl font-bold leading-tight text-text-primary md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-secondary md:text-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
