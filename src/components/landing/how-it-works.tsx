import { Download, Settings, Zap } from "lucide-react";

const STEPS = [
  {
    icon: Download,
    title: "INSTALL",
    description: "One command to add Worker K to Claude Code",
    code: "claude plugin install WeiKhjan/worker-k",
    color: "text-blue-400",
    borderColor: "border-blue-500/30",
  },
  {
    icon: Settings,
    title: "CONFIGURE",
    description: "Install Python dependencies for the skills you need",
    code: "pip install openpyxl pandas pdfplumber",
    color: "text-amber-400",
    borderColor: "border-amber-500/30",
  },
  {
    icon: Zap,
    title: "DELEGATE",
    description: "Just talk to Claude naturally — Worker K skills activate automatically",
    code: '"Read this Excel and create a summary report"',
    color: "text-emerald-400",
    borderColor: "border-emerald-500/30",
  },
];

export function HowItWorks() {
  return (
    <section className="relative px-6 py-24">
      <div className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="mx-auto max-w-4xl">
        <div className="mb-16 text-center">
          <h2
            className="mb-4 text-xl sm:text-2xl text-amber-400"
            style={{ fontFamily: "'Press Start 2P', monospace" }}
          >
            HOW IT WORKS
          </h2>
          <p className="text-gray-400">Three steps to your AI workforce.</p>
        </div>

        <div className="space-y-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className={`flex items-start gap-6 rounded-xl border bg-gray-900/30 p-6 ${step.borderColor}`}
              >
                {/* Step number */}
                <div className="flex flex-col items-center">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-gray-800 bg-gray-900"
                    style={{ fontFamily: "'Press Start 2P', monospace" }}
                  >
                    <span className={`text-lg ${step.color}`}>{i + 1}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="mt-2 h-6 w-px bg-gray-800" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${step.color}`} />
                    <h3
                      className="text-xs text-white"
                      style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.6rem" }}
                    >
                      {step.title}
                    </h3>
                  </div>
                  <p className="mb-3 text-sm text-gray-400">{step.description}</p>
                  <div className="rounded-lg border border-gray-800 bg-gray-950 px-4 py-2.5">
                    <code className="text-sm text-gray-300">
                      <span className="text-amber-500">$</span> {step.code}
                    </code>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
