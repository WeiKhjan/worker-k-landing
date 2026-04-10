import Image from "next/image";
import { SITE } from "@/lib/constants";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      {/* Pixel grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(251,191,36,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(251,191,36,0.3) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Logo */}
        <div className="relative mx-auto mb-8 w-32 h-32 sm:w-40 sm:h-40">
          <div className="absolute inset-0 rounded-2xl bg-amber-500/20 blur-xl" />
          <Image
            src="/logo.png"
            alt="Worker K"
            width={160}
            height={160}
            className="relative rounded-2xl border-2 border-amber-500/30"
            priority
          />
        </div>

        {/* Title */}
        <h1
          className="mb-4 text-3xl sm:text-4xl md:text-5xl text-amber-400"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
        >
          Worker K
        </h1>

        {/* Subtitle */}
        <p
          className="mb-2 text-lg sm:text-xl text-amber-500/80"
          style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.7rem", lineHeight: "1.8" }}
        >
          YOUR AI WORKFORCE
        </p>

        {/* Description */}
        <p className="mx-auto mb-10 max-w-2xl text-lg text-gray-400">
          One agent, many roles. Office automation skills for Claude Code.
          <br className="hidden sm:block" />
          Excel, Word, PDF, research, bank reconciliation, and more &mdash;
          built for accounting and professional service firms.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-lg border-2 border-amber-500 bg-amber-500/10 px-8 py-3 font-medium text-amber-400 transition hover:bg-amber-500/20"
          >
            <span className="relative z-10" style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.65rem" }}>
              INSTALL PLUGIN
            </span>
          </a>
          <a
            href="#agents"
            className="rounded-lg border border-gray-700 px-8 py-3 text-sm text-gray-400 transition hover:border-gray-500 hover:text-white"
          >
            Learn More
          </a>
        </div>

        {/* Install command */}
        <div className="mt-8 inline-block rounded-lg border border-gray-800 bg-gray-900/50 px-6 py-3">
          <code className="text-sm text-gray-400">
            <span className="text-amber-500">$</span> claude plugin install WeiKhjan/worker-k
          </code>
        </div>
      </div>
    </section>
  );
}
