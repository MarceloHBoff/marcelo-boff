import type { Dictionary } from "@/lib/dictionary";

export type Skill = {
  text: string;
  /** Path under /public. When missing, `badge` is shown instead. */
  icon?: string;
  badge?: string;
};

export type SkillGroupData = {
  /** Fixed title, or a key of the dictionary's `skills` section. */
  title: string | { key: keyof Dictionary["skills"] };
  skills: Skill[];
};

/** Ordered by relevance: the first group is the most important. */
export const skillGroups: SkillGroupData[] = [
  {
    title: { key: "ai" },
    skills: [
      { text: "Claude Code", icon: "/skills/claude-code.svg" },
      { text: "OpenAI Codex", badge: "CX" },
      { text: "Orca", badge: "OR" },
      { text: "MCP", icon: "/skills/mcp.svg" },
      { text: "Multi-agent Systems", badge: "MA" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { text: "React", icon: "/skills/react.svg" },
      { text: "TypeScript", icon: "/skills/typescript.svg" },
      { text: "Next.js", icon: "/skills/next-js.svg" },
      { text: "JavaScript", icon: "/skills/javascript.svg" },
      { text: "Tailwind CSS", icon: "/skills/tailwind-css.svg" },
      { text: "HTML", icon: "/skills/html.svg" },
      { text: "CSS", icon: "/skills/css.svg" },
      { text: "Vue.js", icon: "/skills/vue-js.svg" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { text: "C#", icon: "/skills/c.svg" },
      { text: ".NET", icon: "/skills/net.svg" },
      { text: "Node.js", icon: "/skills/node-js.svg" },
      { text: "REST APIs", icon: "/skills/api.svg" },
      { text: "Clean Architecture", badge: "CA" },
      { text: "DDD", badge: "DDD" },
    ],
  },
  {
    title: { key: "cloud" },
    skills: [
      { text: "AWS", badge: "AWS" },
      { text: "Azure", badge: "Az" },
      { text: "Azure DevOps", icon: "/skills/azure-devops.svg" },
      { text: "Git", icon: "/skills/git.svg" },
      { text: "GitHub", icon: "/skills/github.svg" },
      { text: "Scrum", icon: "/skills/scrum.svg" },
    ],
  },
  {
    title: { key: "database" },
    skills: [
      { text: "SQL Server", icon: "/skills/sql-server.svg" },
      { text: "PostgreSQL", icon: "/skills/postgre-sql.svg" },
      { text: "MongoDB", icon: "/skills/mongo-db.svg" },
      { text: "MySQL", icon: "/skills/my-sql.svg" },
    ],
  },
  {
    title: "Mobile",
    skills: [
      { text: "React Native", icon: "/skills/react-native.svg" },
      { text: "Expo", icon: "/skills/expo.svg" },
      { text: "Android Studio", icon: "/skills/android-studio.svg" },
    ],
  },
];
