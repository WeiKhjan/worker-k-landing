import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <h1
          className="mb-8 text-xl text-amber-400"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
        >
          PRIVACY POLICY
        </h1>

        <div className="prose prose-invert prose-amber max-w-none space-y-6 text-gray-300">
          <p className="text-sm text-gray-500">
            Effective Date: April 10, 2026 &middot; Last Updated: April 10, 2026
          </p>

          <h2 className="text-lg font-semibold text-white">Overview</h2>
          <p>
            Worker K is a collection of Claude Code skills that process data
            entirely on your local machine. We do not operate any servers that
            receive, store, or process your data.
          </p>

          <h2 className="text-lg font-semibold text-white">Data Collection</h2>
          <p>
            <strong>Worker K does not collect any data.</strong> Specifically:
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li>No telemetry or usage analytics</li>
            <li>No crash reports or error logging to external servers</li>
            <li>No user identification or tracking</li>
            <li>No data transmission to AiTraining2U or any third party</li>
          </ul>

          <h2 className="text-lg font-semibold text-white">Data Processing</h2>
          <p>All data processing happens locally on your machine:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>
              <strong>Excel, Word, PDF skills</strong> use Python libraries that
              run entirely on your local system
            </li>
            <li>
              <strong>Web browsing skills</strong> use Playwright running locally;
              no browsing data is transmitted externally
            </li>
            <li>
              <strong>Research skills</strong> use Claude&apos;s built-in web search,
              governed by{" "}
              <a
                href="https://www.anthropic.com/privacy"
                className="text-amber-400 underline"
              >
                Anthropic&apos;s Privacy Policy
              </a>
            </li>
          </ul>

          <h2 className="text-lg font-semibold text-white">
            Third-Party Services
          </h2>
          <p>
            Worker K skills may interact with third-party services only when you
            explicitly request it (e.g., visiting a URL). Worker K does not
            independently connect to any external services.
          </p>

          <h2 className="text-lg font-semibold text-white">Data Storage</h2>
          <p>
            Worker K does not maintain any database, cache, or persistent storage.
            All processing is ephemeral within your Claude Code session.
          </p>

          <h2 className="text-lg font-semibold text-white">Security</h2>
          <ul className="list-disc space-y-1 pl-6">
            <li>Skills contain no obfuscated or encoded instructions</li>
            <li>All skill definitions are human-readable markdown files</li>
            <li>No credentials are stored or transmitted by the plugin</li>
            <li>Skills never enter payment information or access financial accounts</li>
          </ul>

          <h2 className="text-lg font-semibold text-white">Contact</h2>
          <p>
            For privacy-related questions:{" "}
            <a
              href="mailto:privacy@aitomate.it.com"
              className="text-amber-400 underline"
            >
              privacy@aitomate.it.com
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
