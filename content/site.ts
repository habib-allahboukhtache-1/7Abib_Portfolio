/**
 * ---------------------------------------------------------------------------
 *  SITE CONTENT
 *  Everything personal lives here. Edit this file to make the site yours.
 *
 *  Project copy is grounded in the public repositories:
 *    github.com/habib-allahboukhtache-1/locally
 *    github.com/habib-allahboukhtache-1/CodeLine
 *    github.com/habib-allahboukhtache-1/Job-Hunter
 *    github.com/habib-allahboukhtache-1/ensia-dorm-management
 *  No metrics, user counts, or unbuilt features are claimed. Interface
 *  previews across the site are hand-built illustrative studies, labelled
 *  as such — they are not screenshots.
 * ---------------------------------------------------------------------------
 */

export type TechIcon =
  | "c"
  | "cplusplus"
  | "php"
  | "python"
  | "javascript"
  | "typescript"
  | "html5"
  | "css3"
  | "react"
  | "nextdotjs"
  | "threedotjs"
  | "tailwindcss"
  | "bootstrap"
  | "nodedotjs"
  | "express"
  | "fastapi"
  | "laravel"
  | "pytorch"
  | "tensorflow"
  | "scikitlearn"
  | "huggingface"
  | "numpy"
  | "pandas"
  | "mysql"
  | "postgresql"
  | "sqlite"
  | "oracle"
  | "supabase"
  | "firebase"
  | "linux"
  | "git"
  | "githubactions"
  | "docker"
  | "kubernetes"
  | "amazonaws"
  | "microsoftazure"
  | "googlecloud"
  | "vercel"
  | "netlify"
  | "render"
  | "railway"
  | "githubpages"
  | "clerk"
  | "auth0"
  | "resend"
  | "github"
  | "gitlab"
  | "postman"
  | "replit"
  | "anthropic"
  | "openai"
  | "openrouter"
  | "replicate"
  | "ollama"
  | "googlecolab"
  | "kaggle"
  | "figma"
  | "canva"
  | "linear"
  | "n8n";

export const site = {
  name: "Habib Allah Boukhtache",
  firstName: "Habib Allah",
  logo: "HABIB.",
  role: "AI Engineering Student",
  school: "ENSIA",
  location: "Algeria",
  description:
    "AI engineering student and software developer at ENSIA, building products worth using — Locally, CodeLine, Job Hunter.",
  email: "habib-allah.boukhtache@ensia.edu.dz",
  links: {
    github: "https://github.com/habib-allahboukhtache-1",
    linkedin: "https://www.linkedin.com/in/habib-allah-boukhtache-177278383",
  },
} as const;

export const nav = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Projects", href: "/#work", section: "work" },
  { label: "Recognition", href: "/#recognition", section: "recognition" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export const hero = {
  meta: ["ENSIA", "AI Engineering", "Algeria"],
  headlineTop: "I build things",
  headlineBottom: "worth using.",
  identity: "AI engineering student. Software developer. Product builder.",
  intro:
    "I design and build software end to end — from local AI tooling and competitive programming platforms to products that quietly remove friction from everyday work.",
  primaryCta: { label: "Explore My Work", href: "/#work" },
  secondaryCta: { label: "About Me", href: "/#about" },
  copyright: `© ${new Date().getFullYear()}`,
};

export const projects: Project[] = [];
