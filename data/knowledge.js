// Pre-written answers for the "Ask AI" chat.
// The first pattern that matches the question wins, so the order matters.
export const knowledge = [
  {
    pattern: /language|speak|amharic|oromo|english/,
    answer: "I speak Amharic natively, English professionally, and some Afan Oromo.",
  },
  {
    pattern: /fellowship|evasue|eva sue|evangelical|union/,
    answer:
      "ARU EvaSUE is the Arsi University Fellowship Management Portal, live at aru-evasue-fellowship.vercel.app. It connects four campus fellowships and a General Fellowship in one platform, with member registration, role-based access, leadership and ministry management, announcements, email OTP verification, and AI-powered fellowship support. Built with Next.js, Express, and MySQL (TiDB Cloud).",
  },
  {
    pattern: /avail|hire|open|job|freelance|role|work with/,
    answer:
      "Yes, I'm available for projects and roles. The quickest way to reach me is eyosi4314@gmail.com.",
  },
  {
    pattern: /contact|email|reach|github|phone|where/,
    answer:
      "Email: eyosi4314@gmail.com. GitHub: github.com/eyosi-ai-leader. I'm based in Ethiopia and usually reply within 24 hours.",
  },
  {
    pattern: /educat|school|universit|study|degree|gpa|grad|exam/,
    answer:
      "BSc in Information Systems from Arsi University, graduating in 2026 with Very Great Distinction. CGPA 3.76 out of 4.00, exit exam score 79.",
  },
  {
    pattern: /stack|tech|tool|skill|framework|react|node|sql|database/,
    answer:
      "Frontend: React, Next.js, TypeScript, HTML/CSS, Tailwind. Backend: Node.js, Express, REST, JWT. Data: MySQL, MongoDB. AI: OpenAI API, chatbots, automation. I'm exploring Docker, Prisma, and LangChain.",
  },
  {
    pattern: /ai|llm|agent|chatbot|openai|intelligen/,
    answer:
      "I build AI into products: chatbots and assistants connected to real application data. The garage management system has an AI chatbot for customer questions, and the fellowship portal has an AI assistant for fellowship support.",
  },
  {
    pattern: /project|garage|church|club|built|shipped|portfolio/,
    answer:
      "I've shipped four projects: the ARU EvaSUE fellowship management portal, an AI-powered garage management system, an AI-powered church management platform, and the Arsi Technology Club platform.",
  },
  {
    pattern: /who|you|about|do|build|what/,
    answer:
      "I'm Eyosiyas, a software developer. I build full-stack products with clean interfaces, solid APIs, reliable databases, and AI inside.",
  },
];

export const fallbackAnswer =
  "I can answer questions about my skills, projects, education, languages, and availability. Try one of the buttons below.";

export const greeting =
  "Hi, I'm Eyosiyas's AI assistant. Ask me about his work, projects, background, vision, or how to hire him.";

export const suggestionChips = [
  "What do you build?",
  "His story",
  "Vision & goals",
  "Tech stack",
  "Are you available?",
  "Contact",
];