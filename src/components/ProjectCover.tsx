import Image from "next/image";
import type { Project } from "@/types";

/** Screenshot when one exists, otherwise a typographic cover so cards keep one rhythm. */
export default function ProjectCover({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  if (project.thumbnail) {
    return <Image src={project.thumbnail} alt={project.title} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-700 group-hover:scale-105" />;
  }
  return (
    <div className="bg-grid absolute inset-0 grid place-items-center bg-surface">
      <span className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {project.title}
        <span className="text-accent">.</span>
      </span>
    </div>
  );
}
