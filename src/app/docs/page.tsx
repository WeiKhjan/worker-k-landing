import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { SITE } from "@/lib/constants";

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <h1
          className="mb-8 text-xl text-amber-400"
          style={{ fontFamily: "'Press Start 2P', monospace" }}
        >
          GETTING STARTED
        </h1>

        <div className="space-y-10 text-gray-300">
          {/* Step 1 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">
              1. Install Worker K
            </h2>
            <p className="mb-3">
              Install the plugin directly from Claude Code:
            </p>
            <div className="rounded-lg border border-gray-800 bg-gray-950 px-5 py-3">
              <code className="text-sm">
                <span className="text-amber-500">$</span> claude plugin install
                WeiKhjan/worker-k
              </code>
            </div>
          </section>

          {/* Step 2 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">
              2. Install Python Dependencies
            </h2>
            <p className="mb-3">
              Most Worker K skills use Python libraries for document processing.
              Install them all at once:
            </p>
            <div className="rounded-lg border border-gray-800 bg-gray-950 px-5 py-3">
              <code className="text-sm leading-relaxed">
                <span className="text-amber-500">$</span> pip install openpyxl
                xlrd pandas xlsxwriter python-docx docx2txt pdfplumber PyPDF2
                reportlab pikepdf fpdf2 playwright beautifulsoup4 tabulate
              </code>
            </div>
            <p className="mt-3 text-sm text-gray-500">
              For web browsing, also run:{" "}
              <code className="text-amber-500/80">
                playwright install chromium
              </code>
            </p>
          </section>

          {/* Step 3 */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">
              3. Start Using Skills
            </h2>
            <p className="mb-4">
              Once installed, Worker K skills activate automatically when Claude
              detects a relevant task. You can also invoke them directly:
            </p>

            <div className="space-y-4">
              <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
                <p className="mb-2 text-sm font-medium text-amber-400">
                  Excel Processing
                </p>
                <p className="text-sm text-gray-400">
                  &quot;Read Sales_Q1.xlsx and create a pivot table by product
                  category&quot;
                </p>
              </div>

              <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
                <p className="mb-2 text-sm font-medium text-amber-400">
                  Bank Reconciliation
                </p>
                <p className="text-sm text-gray-400">
                  &quot;Generate a bank reconciliation for March 2026 using these
                  two files&quot;
                </p>
              </div>

              <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
                <p className="mb-2 text-sm font-medium text-amber-400">
                  Research
                </p>
                <p className="text-sm text-gray-400">
                  &quot;Research the latest withholding tax rates for royalty
                  payments to non-residents in Malaysia&quot;
                </p>
              </div>

              <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
                <p className="mb-2 text-sm font-medium text-amber-400">
                  PDF Processing
                </p>
                <p className="text-sm text-gray-400">
                  &quot;Extract all tables from this PDF bank statement and save
                  as Excel&quot;
                </p>
              </div>
            </div>
          </section>

          {/* Skills reference */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">
              Skills Reference
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-800 bg-gray-900/50">
                    <th className="px-4 py-2 text-left text-amber-400">
                      Skill
                    </th>
                    <th className="px-4 py-2 text-left text-amber-400">
                      Description
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["excel-processing", "Read, create, edit, analyze, reconcile, chart, pivot Excel files"],
                    ["word-processing", "Read, create, edit, mail merge Word documents"],
                    ["pdf-processing", "Extract, merge, split, watermark, fill forms, generate PDFs"],
                    ["research", "Structured research on tax, audit, regulatory topics"],
                    ["web-browse", "Browse, screenshot, scrape, fill forms via Playwright"],
                    ["bank-reconciliation", "Bank-to-book reconciliation with Excel output"],
                    ["claim-form-extraction", "Parse claim forms into structured Excel data"],
                    ["management-rep-letter", "Template-based audit letter generation"],
                  ].map(([skill, desc]) => (
                    <tr key={skill}>
                      <td className="px-4 py-2 font-mono text-amber-500/80">
                        {skill}
                      </td>
                      <td className="px-4 py-2 text-gray-400">{desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Links */}
          <section>
            <h2 className="mb-3 text-lg font-semibold text-white">Links</h2>
            <ul className="space-y-2">
              <li>
                <a
                  href={SITE.github}
                  className="text-amber-400 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Repository
                </a>{" "}
                &mdash; Source code, issues, and releases
              </li>
              <li>
                <a href="/privacy" className="text-amber-400 underline">
                  Privacy Policy
                </a>{" "}
                &mdash; How Worker K handles your data
              </li>
              <li>
                <a
                  href="mailto:support@aitomate.it.com"
                  className="text-amber-400 underline"
                >
                  support@aitomate.it.com
                </a>{" "}
                &mdash; Get help
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
