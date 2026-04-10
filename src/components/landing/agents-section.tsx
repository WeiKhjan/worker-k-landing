import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AGENT_PERSONAS } from "@/lib/constants";

export function AgentsSection() {
  return (
    <section id="agents" className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2
            className="mb-4 text-xl sm:text-2xl text-amber-400"
            style={{ fontFamily: "'Press Start 2P', monospace" }}
          >
            ONE AGENT, MANY ROLES
          </h2>
          <p className="text-gray-400">
            Worker K adapts to your needs. Each persona brings specialized skills to the table.
          </p>
        </div>

        {/* Persona cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {AGENT_PERSONAS.map((persona) => (
            <div
              key={persona.id}
              className={`group relative overflow-hidden rounded-xl border-2 bg-gray-900/50 p-6 transition hover:bg-gray-900/80 ${persona.borderColor}`}
              style={{ borderColor: `${persona.color}33` }}
            >
              {/* Pixel corner decorations */}
              <div
                className="absolute top-0 left-0 h-3 w-3"
                style={{ backgroundColor: persona.color, opacity: 0.5 }}
              />
              <div
                className="absolute top-0 right-0 h-3 w-3"
                style={{ backgroundColor: persona.color, opacity: 0.5 }}
              />
              <div
                className="absolute bottom-0 left-0 h-3 w-3"
                style={{ backgroundColor: persona.color, opacity: 0.5 }}
              />
              <div
                className="absolute bottom-0 right-0 h-3 w-3"
                style={{ backgroundColor: persona.color, opacity: 0.5 }}
              />

              {/* Header */}
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg" style={{ boxShadow: `0 0 20px ${persona.color}33` }}>
                    <Image
                      src="/logo.png"
                      alt={persona.title}
                      width={48}
                      height={48}
                      className="rounded-lg"
                      style={{ filter: `drop-shadow(0 0 8px ${persona.color})` }}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: "'Press Start 2P', monospace", fontSize: "0.6rem", lineHeight: "1.6" }}
                    >
                      {persona.title.toUpperCase()}
                    </h3>
                    <p className="text-sm text-gray-400">{persona.tagline}</p>
                  </div>
                </div>
                {persona.status === "coming-soon" && (
                  <Badge variant="outline" className="border-amber-500/50 text-amber-500 text-xs">
                    Coming Soon
                  </Badge>
                )}
              </div>

              {/* Skills as RPG stat list */}
              <div className="space-y-2">
                {persona.skills.map((skill, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: persona.color }}
                    />
                    <span className="text-sm text-gray-300">{skill}</span>
                    {/* Skill bar */}
                    <div className="ml-auto h-1 w-16 overflow-hidden rounded-full bg-gray-800">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          backgroundColor: persona.color,
                          width: `${70 + Math.random() * 30}%`,
                          opacity: 0.7,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
