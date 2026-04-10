import Image from "next/image";
import { SITE } from "@/lib/constants";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-amber-500/20 bg-[#0a0e27]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Worker K"
            width={40}
            height={40}
            className="rounded-lg"
          />
          <span
            className="text-lg text-amber-400"
            style={{ fontFamily: "'Press Start 2P', monospace" }}
          >
            {SITE.name}
          </span>
        </a>
        <div className="flex items-center gap-6">
          <a
            href="#agents"
            className="hidden text-sm text-gray-400 transition hover:text-amber-400 sm:block"
          >
            Agents
          </a>
          <a
            href="#skills"
            className="hidden text-sm text-gray-400 transition hover:text-amber-400 sm:block"
          >
            Skills
          </a>
          <a
            href="/docs"
            className="hidden text-sm text-gray-400 transition hover:text-amber-400 sm:block"
          >
            Docs
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-400 transition hover:bg-amber-500/20"
          >
            Install Plugin
          </a>
        </div>
      </div>
    </nav>
  );
}
