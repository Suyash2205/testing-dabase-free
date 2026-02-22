"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { SectionWrapper } from "@/components/SectionWrapper";

const projects = [
  {
    title: "E-commerce Platform",
    description:
      "Full-stack e-commerce with cart, checkout, and admin dashboard. Built with Next.js and a headless CMS.",
    href: "https://example.com",
    github: "https://github.com",
    tags: ["Next.js", "TypeScript", "Tailwind", "Stripe"],
  },
  {
    title: "Design System",
    description:
      "Reusable component library and design tokens for consistent UI across products.",
    github: "https://github.com",
    tags: ["React", "Storybook", "CSS Variables"],
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics and reporting with charts, filters, and export.",
    href: "https://example.com",
    github: "https://github.com",
    tags: ["Next.js", "D3.js", "PostgreSQL"],
  },
];

export default function ProjectsPage() {
  return (
    <div className="container-custom py-20">
      <SectionWrapper className="mb-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          Projects
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          A selection of work I&apos;ve shipped — from side projects to
          production apps.
        </p>
      </SectionWrapper>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            href={project.href}
            github={project.github}
            tags={project.tags}
            delay={i * 0.1}
          />
        ))}
      </div>
    </div>
  );
}
