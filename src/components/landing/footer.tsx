import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <span
              className="text-sm text-amber-400/60"
              style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.5rem" }}
            >
              WORKER K
            </span>
            <p className="mt-1 text-sm text-gray-500">
              Built by {SITE.author} &middot; &copy; {new Date().getFullYear()}
            </p>
          </div>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-amber-400">
              GitHub
            </a>
            <a href="/privacy" className="transition hover:text-amber-400">
              Privacy
            </a>
            <a href="/docs" className="transition hover:text-amber-400">
              Docs
            </a>
            <a href={`mailto:support@aitomate.it.com`} className="transition hover:text-amber-400">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-600">
            Powered by Claude Code &middot; Anthropic
          </p>
        </div>
      </div>
    </footer>
  );
}
