"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { SkillBadge } from "@/components/SkillBadge";
import { motion } from "framer-motion";

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Framer Motion",
  "Git",
  "REST APIs",
];

const timeline = [
  {
    year: "2022 – Present",
    title: "Senior Developer",
    org: "Company",
    description: "Building modern web applications and leading frontend initiatives.",
  },
  {
    year: "2020 – 2022",
    title: "Frontend Developer",
    org: "Startup",
    description: "Shipped multiple product features and improved performance.",
  },
  {
    year: "2018 – 2020",
    title: "Junior Developer",
    org: "Agency",
    description: "Started career in web development and design systems.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-custom py-20">
      <SectionWrapper delay={0} className="mb-20">
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          About
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          I&apos;m a creative developer focused on building fast, accessible
          experiences on the web. I work across the stack with a strong focus on
          frontend architecture, design systems, and user experience. When
          I&apos;m not coding, I enjoy exploring new tools and sharing what
          I learn.
        </p>
      </SectionWrapper>

      <SectionWrapper id="skills" delay={0.1} className="mb-20">
        <h2 className="mb-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Skills
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <SkillBadge key={skill} name={skill} delay={i * 0.05} />
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="timeline" delay={0.2}>
        <h2 className="mb-8 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Experience & Education
        </h2>
        <div className="space-y-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item.title + item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border-l-2 border-zinc-200 pl-6 dark:border-zinc-700"
            >
              <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {item.year}
              </span>
              <h3 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {item.title} · {item.org}
              </h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
