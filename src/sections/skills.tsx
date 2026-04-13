import MotionDiv from "@/components/motion-div";
import MotionList from "@/components/motion-list";
import {
  BadgeCheck,
  BookOpenCheck,
  Braces,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Gauge,
  GraduationCap,
  LayoutGrid,
  Layers3,
  MousePointer2,
  PanelTop,
  PlugZap,
  RefreshCw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  SquareCode,
  Server,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type Skill = {
  name: string;
  tooltip?: string;
  icon: LucideIcon;
};

const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend & UI",
    skills: [
      { name: "HTML", tooltip: "Semantic HTML structure and content markup", icon: FileCode2 },
      { name: "CSS", tooltip: "Responsive styling and layout systems", icon: LayoutGrid },
      { name: "JavaScript", tooltip: "Interactive client-side behavior", icon: SquareCode },
      { name: "Bootstrap", tooltip: "Fast responsive UI implementation", icon: Layers3 },
      { name: "AJAX", tooltip: "Asynchronous browser-server communication", icon: RefreshCw },
      { name: "jQuery", tooltip: "Legacy DOM scripting and UI helpers", icon: MousePointer2 },
    ],
  },
  {
    title: "Backend & CMS",
    skills: [
      { name: "PHP", icon: Server },
      { name: "Laravel", icon: Braces },
      { name: "WordPress", icon: Globe },
      { name: "REST APIs", icon: PlugZap },
      { name: "MVC", icon: Layers3 },
      { name: "OOP", icon: Braces },
    ],
  },
  {
    title: "Data & Delivery",
    skills: [
      { name: "MySQL", icon: Database },
      { name: "Query Optimization", icon: Gauge },
      { name: "Shopify Integration", icon: ShoppingBag },
      { name: "Postman", icon: Send },
      { name: "cPanel", icon: PanelTop },
    ],
  },
  {
    title: "Workflow",
    skills: [
      { name: "GitHub", icon: GitBranch },
      { name: "Responsive Development", icon: Smartphone },
      { name: "Maintenance", icon: Wrench },
      { name: "Performance Tuning", icon: Gauge },
      { name: "Security Hardening", icon: ShieldCheck },
    ],
  },
  {
    title: "Education & Certification",
    skills: [
      { name: "Diploma in Computer Science and Technology", icon: GraduationCap },
      { name: "ITI", icon: BookOpenCheck },
      { name: "SQL and Relational Databases – IBM", icon: BadgeCheck },
    ],
  },
];

export default function skills() {
  return (
    <section id="skills" className="flex w-full flex-col items-center text-center">
      <MotionDiv>
        <h2 className="mb-4">Skills & Experience</h2>
      </MotionDiv>
      <div className="flex w-full flex-wrap justify-center gap-4">
        {skillGroups.map((item, index) => (
          <MotionDiv key={index}>
            <div className="mb-6 w-full rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm backdrop-blur md:px-6">
              <h3 className="mb-4">{item.title}</h3>
              <MotionList className="flex flex-wrap justify-center gap-3">
                {item.skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </MotionList>
            </div>
          </MotionDiv>
        ))}
      </div>
    </section>
  );
}

function SkillCard({ icon: Icon, name, tooltip }: Skill) {
  if (!tooltip) {
    return (
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-transform duration-200 ease-linear hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/20"
        aria-label={name}
      >
        <Icon className="size-4 shrink-0 text-black/70" />
        <span>{name}</span>
      </button>
    );
  }

  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-transform duration-200 ease-linear hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-black/20"
            aria-label={name}
          >
            <Icon className="size-4 shrink-0 text-black/70" />
            <span>{name}</span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={10} className="z-50">
          <p className="text-xs">{tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
