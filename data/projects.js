// The 4 deployments shown in the "Systems I've shipped" section.
// url = live website link (leave it out if the project is not deployed).
// status = "live", "in development", or "not deployed yet".
export const projects = [
  {
    id: "DEP-01",
    title: "AI-Powered Garage Management System",
    description:
      "Full-stack platform with role-based workflows, an AI chatbot, and repair management.",
    status: "live",
    url: "https://asela-garage-management.netlify.app/",
    nodes: ["React UI", "Express API", "MySQL", "AI chatbot"],
    tags: ["React", "Node.js", "Express", "MySQL", "AI"],
    logs: [
      "auth service ready",
      "role-based access enabled",
      "repair workflow synced",
      "chatbot online",
    ],
  },
  {
    id: "DEP-02",
    title: "AI-Powered Church Management Platform",
    description:
      "A complete platform for church life: a public website, member accounts with email verification and Google sign-in, role-based access for admins, pastors, and ministry leaders, announcements with live notifications and email, prayer requests, and an AI assistant.",
    status: "not deployed yet",
    nodes: ["Next.js UI", "Express API", "MySQL", "Church AI"],
    tags: ["Next.js", "Node.js", "Express", "MySQL", "Tailwind", "AI"],
    logs: [
      "email verification active",
      "role-based access enabled",
      "announcements and notifications live",
      "church AI assistant online",
    ],
  },
  {
    id: "DEP-03",
    title: "Arsi Technology Club Platform",
    description:
      "Events, registrations, and announcements for a growing student tech community.",
    status: "live",
    url: "https://arutechclub.netlify.app/",
    nodes: ["Vite + React", "Events API", "Data", "AI"],
    tags: ["React", "Vite", "AI"],
    logs: [
      "events synced",
      "registration open",
      "announcements live",
      "assistant online",
    ],
  },
 
{
  id: "DEP-04",
  title: "ARU EvaSUE: Arsi University Fellowship Management Portal",
  description:
    "A full-stack digital management platform developed for Arsi University Evangelical Students Union (ARU EvaSUE). The platform connects and manages four campus fellowships and one General Fellowship through a centralized system. It provides member registration, authentication, role-based access control, fellowship leadership management, department and ministry management, announcements, email OTP verification, password recovery, and AI-powered fellowship support. The General Fellowship brings together leaders and members from all four campus fellowships to strengthen unity, collaboration, and joint spiritual activities.",
  status: "deployed",
  nodes: [
    "Next.js Frontend",
    "Express.js REST API",
    "Node.js Backend",
    "MySQL (TiDB Cloud)",
    "Cloudinary",
    "Vercel & Railway",
  ],
  tags: [
    "JavaScript",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MySQL",
    "TiDB Cloud",
    "REST API",
    "JWT Authentication",
    "Role-Based Access Control",
    "Cloudinary",
    "Email OTP Verification",
    "AI Integration",
    "Full-Stack Development",
  ],
  logs: [
    "four campus fellowships integrated into one management platform",
    "General Fellowship established for university-wide collaboration",
    "member registration and authentication implemented",
    "role-based access control and permissions configured",
    "fellowship and department management integrated",
    "leadership and ministry assignment features implemented",
    "email OTP verification and password recovery implemented",
    "Cloudinary media upload integration configured",
    "AI-powered fellowship support integrated",
    "frontend deployed on Vercel and backend on Railway",
  ],
},

];