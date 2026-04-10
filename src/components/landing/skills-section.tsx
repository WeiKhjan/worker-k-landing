import { SKILL_CATEGORIES } from "@/lib/constants";

export function SkillsSection() {
  return (
    <section id="skills" className="relative px-6 py-24">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2
            className="mb-4 text-xl sm:text-2xl text-amber-400"
            style={{ fontFamily: "'Press Start 2P', monospace" }}
          >
            SKILL INVENTORY
          </h2>
          <p className="text-gray-400">
            8 specialized skills ready to deploy. Each one battle-tested in production.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group rounded-xl border border-gray-800 bg-gray-900/30 p-5 transition hover:border-amber-500/30 hover:bg-gray-900/60"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 bg-gray-900">
                    <Icon className={`h-5 w-5 ${category.color}`} />
                  </div>
                  <h3
                    className="text-xs text-white"
                    style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.55rem" }}
                  >
                    {category.title.toUpperCase()}
                  </h3>
                </div>
                <ul className="space-y-1.5">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-400">
                      <span className="text-amber-500/60">&#9654;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
