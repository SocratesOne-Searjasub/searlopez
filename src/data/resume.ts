import type { ImageMetadata } from "astro";
import fpsGoldIcon from "../assets/experience/fps-gold-icon.svg";
import viaMotorsIcon from "../assets/experience/via-motors-icon.png";

export interface ExperienceEntry {
  company: string;
  client?: string;
  role: string;
  note?: string;
  // Slug of the matching entry in src/content/work. Its logo becomes the
  // company tile and the company name links to that page.
  work?: string;
  // Company logo for entries without a project page.
  logo?: ImageMetadata;
  logoOnWhite?: boolean;
  start: string;
  end: string;
  bullets: string[];
}

export const resume = {
  headline: "Senior Software Engineer",
  focus: "Full-Stack: TypeScript, React, Node.js, AWS, PostgreSQL",
  summary:
    "I'm a senior full-stack engineer with nearly six years of experience building fintech, banking, and lending software, mostly with React, TypeScript, Node.js, Java, and PostgreSQL. Right now I'm helping move VEHCS, the USDA system vets use to certify animals for export, from legacy JavaServer Faces to REST services. Before that, I helped modernize FLEX, USDA's farm loan application, on AWS Lambda. On the side, I founded RightOffs, a bookkeeping app for self-employed people that I built and run end to end. I use AI tools like Claude Code every day to work faster, from prototyping to debugging and code review.",
  skills: [
    { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL"] },
    { group: "Front end", items: ["React", "Next.js", "Angular", "HTML", "CSS"] },
    {
      group: "Back end",
      items: ["Node.js", "Express", "REST API and service design", "AWS Lambda", "API Gateway", "Spring Boot", "Plaid and Stripe webhooks"],
    },
    { group: "Data", items: ["PostgreSQL schema design and query optimization", "MySQL", "MongoDB"] },
    {
      group: "AI tooling",
      items: ["Claude Code and other coding agents for prototyping, implementation, debugging, and review", "Claude API in production"],
    },
    {
      group: "Practices",
      items: ["Docker", "Git and GitHub", "Unit and integration testing", "Automated test frameworks", "CI/CD", "Agile and SAFe"],
    },
  ],
  experience: [
    {
      company: "AttainX, Inc.",
      client: "USDA",
      role: "Senior Software Engineer",
      note: "Previously Senior AWS Developer on FLEX, promoted from JEE Developer, Cloud Technology.",
      work: "attainx-usda",
      start: "Nov 2023",
      end: "Present",
      bullets: [
        "Since April 2026, decomposing VEHCS, the USDA Veterinary Export Health Certification System, from legacy JavaServer Faces into a REST API architecture with independently deployable services.",
        "Modernized FLEX, the USDA Farm Loan Employee eXperience where loan officers review and approve or deny loans, migrating Java Spring Boot endpoints to AWS Lambda services and APIs behind a modern Angular front end.",
        "Implemented JWT session token management, remediating authentication and session-handling vulnerabilities in a federal application.",
        "Built and maintained automated testing frameworks across the FLEX platform, reducing deployment errors by 20%.",
        "Promoted to Senior AWS Developer in recognition of contributions to FLEX, a mission-critical USDA application.",
      ],
    },
    {
      company: "Socrates ONE, RightOffs",
      role: "Founder and CEO, sole engineer",
      note: "Side venture, built outside full-time work.",
      work: "socrates-one",
      start: "Apr 2025",
      end: "Present",
      bullets: [
        "Sole engineer on a fintech SaaS live in production: Next.js and React front end, Android app on Google Play with iPhone in development, Node.js and TypeScript API, PostgreSQL, deployed and operated end to end.",
        "Built secure ingestion and webhook handling for Plaid bank data and Stripe billing, with encrypted storage and secure authentication for sensitive financial records.",
        "Shipped an LLM pipeline on the Anthropic Claude API that categorizes transactions and extracts receipt data, so customer books stay current without manual entry.",
        "Work directly with users and a CPA launch partner to turn feedback into shipped product changes.",
      ],
    },
    {
      company: "FPS GOLD",
      role: "E-Banking Backend Developer",
      note: "Promoted from Development Intern.",
      logo: fpsGoldIcon,
      logoOnWhite: true,
      start: "Mar 2021",
      end: "Oct 2023",
      bullets: [
        "Implemented backend caching that reduced load times by 80%.",
        "Designed a microservices architecture that cut data transfer time to third-party integrations by 30%.",
        "Partnered with two teams of five front-end developers to identify and resolve critical production issues.",
        "Automated endpoint testing with Postman across 150+ endpoints, cutting test cycle time by 75% and doubling coverage.",
      ],
    },
    {
      company: "VIA Motors",
      role: "Android Development Intern",
      logo: viaMotorsIcon,
      start: "Jan 2021",
      end: "Mar 2021",
      bullets: [
        "Optimized a native Android app in Kotlin and XML and shipped new UI features with a cross-functional team.",
      ],
    },
  ] satisfies ExperienceEntry[],
  education: [
    {
      school: "Neumont College of Computer Science",
      degree: "Bachelor of Science, Computer Science",
      detail: "GPA 3.98 / 4.0",
      start: "2018",
      end: "2021",
    },
  ],
};
