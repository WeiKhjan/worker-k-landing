import {
  Briefcase,
  Search,
  Calculator,
  FileSpreadsheet,
  Shield,
  Globe,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "Worker K",
  tagline: "Your AI Workforce",
  description:
    "One agent, many roles. Office automation skills for Claude Code.",
  url: "https://workerk.aitomate.it.com",
  github: "https://github.com/WeiKhjan/worker-k",
  author: "AiTraining2U",
};

export interface AgentPersona {
  id: string;
  title: string;
  tagline: string;
  color: string;
  borderColor: string;
  skills: string[];
  status: "active" | "coming-soon";
}

export const AGENT_PERSONAS: AgentPersona[] = [
  {
    id: "executive-assistant",
    title: "Executive Assistant",
    tagline: "International operations, email, travel & scheduling",
    color: "#3b82f6",
    borderColor: "border-blue-500",
    skills: [
      "Email triage & response drafting",
      "Flight search & online check-in",
      "Hotel booking & itinerary management",
      "Calendar coordination & scheduling",
    ],
    status: "active",
  },
  {
    id: "audit-agent",
    title: "Audit Agent",
    tagline: "Malaysian external audit context",
    color: "#8b5cf6",
    borderColor: "border-violet-500",
    skills: [
      "GL vs AP/AR reconciliation",
      "Working paper compilation",
      "Financial statement verification",
      "ISA compliance checking",
    ],
    status: "coming-soon",
  },
  {
    id: "tax-agent",
    title: "Tax Agent",
    tagline: "Malaysian tax matters",
    color: "#ef4444",
    borderColor: "border-red-500",
    skills: [
      "Tax computation & estimation",
      "SST compliance verification",
      "PCB/MTD calculation",
      "Tax filing preparation",
    ],
    status: "coming-soon",
  },
  {
    id: "report-compiler",
    title: "Report Compilation Agent",
    tagline: "Malaysian financial reporting framework",
    color: "#10b981",
    borderColor: "border-emerald-500",
    skills: [
      "MPERS/MFRS compliance",
      "Financial statement compilation",
      "Director's report generation",
      "Notes to accounts formatting",
    ],
    status: "coming-soon",
  },
];

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  color: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Office Docs",
    icon: FileSpreadsheet,
    color: "text-blue-400",
    items: ["Excel", "Word", "PDF"],
  },
  {
    title: "Research",
    icon: Search,
    color: "text-violet-400",
    items: ["Web research", "Regulatory analysis", "Due diligence"],
  },
  {
    title: "Finance",
    icon: Calculator,
    color: "text-emerald-400",
    items: ["Bank reconciliation", "Claim extraction", "Tax schedules"],
  },
  {
    title: "Communication",
    icon: Briefcase,
    color: "text-amber-400",
    items: ["Email management", "Document delivery", "Client correspondence"],
  },
  {
    title: "Web Automation",
    icon: Globe,
    color: "text-cyan-400",
    items: ["Web scraping", "Screenshots", "Form filling"],
  },
  {
    title: "Compliance",
    icon: Shield,
    color: "text-red-400",
    items: ["Audit letters", "Regulatory filings", "Management rep letters"],
  },
];
