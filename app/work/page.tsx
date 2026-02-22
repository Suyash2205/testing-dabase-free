import { getWorkItems } from "@/lib/work";
import { WorkCard } from "@/components/WorkCard";
import { SectionWrapper } from "@/components/SectionWrapper";

export const metadata = {
  title: "Work",
  description: "Selected work — brand campaigns, content, and collaborations.",
};

export default async function WorkPage() {
  const items = await getWorkItems();

  return (
    <div className="container-custom py-20">
      <SectionWrapper className="mb-16">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 md:text-5xl">
          Work
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Hover to play · Click to open in a new tab (YouTube).
        </p>
      </SectionWrapper>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <WorkCard key={item.id} item={item} delay={i * 0.1} />
        ))}
      </div>
    </div>
  );
}
