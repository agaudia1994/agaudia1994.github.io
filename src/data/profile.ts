// Edit your public portfolio content here. Never add passwords or API keys.
export const profile = {
  name: "Arvin Gaudia",
  fullName: "Gaudia, Arvin Velasquez",
  role: "Software Developer",
  github: "https://github.com/agaudia1994",
  site: "https://agaudia1994.github.io",
  introduction: "I turn everyday business problems into practical web applications. From the database to the interface, I enjoy making the whole system work together.",
};

export const projects = [
  {
    id: "medibook", name: "MediBook", category: "Appointment management",
    status: "live" as const,
    description: "A patient appointment system with online booking, doctor management, and a dedicated administrator workspace.",
    details: "Built with email verification, authenticator-app MFA for administrators, and role-based access. Deployed with a Blazor frontend, .NET API, and PostgreSQL database.",
    tags: ["C# / .NET 8", "Blazor", "PostgreSQL", "Vercel + Render"],
    url: "https://medibook-portfolio.vercel.app/login",
  },
  {
    id: "queue", name: "QueueFlow", category: "Generic queueing system",
    status: "development" as const,
    description: "A realtime queueing system designed to connect with different applications. In the clinic scenario, doctors act as service counters.",
    details: "Includes an operator workspace, active counters, and a customer display powered by SignalR. Integrated with the appointment system locally; a public demo is not yet deployed.",
    tags: ["C# / .NET 8", "SignalR", "MariaDB", "REST API"],
    url: null,
  },
];

export const skillGroups = [
  { title: "Backend & integration", label: "The logic behind the screen", skills: ["C#", ".NET / ASP.NET Core", "REST APIs", "Entity Framework Core", "SignalR", "Authentication & authorization"] },
  { title: "Frontend development", label: "Interfaces people can use", skills: ["Blazor", "HTML & CSS", "Next.js", "React", "TypeScript", "Responsive interfaces"] },
  { title: "Data & delivery", label: "From local build to live app", skills: ["MariaDB / MySQL", "PostgreSQL", "Git & GitHub", "Bitbucket", "Vercel & Render", "AI-assisted development"] },
];
