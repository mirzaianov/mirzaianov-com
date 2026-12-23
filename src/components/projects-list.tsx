import BlurFade from "@/components/magicui/blur-fade";
import { PROJECTS_DATA } from "@/data/projects-data";

import { ProjectCard } from "./project-card";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsList({ limit = Infinity }: { limit?: number }) {
  return (
    <section className="mx-auto grid max-w-[800px] grid-cols-1 gap-3 sm:grid-cols-2">
      {PROJECTS_DATA.list.slice(0, limit).map((project, id) => (
        <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 15 + id * 0.05}>
          <ProjectCard
            href={project.href}
            key={project.title}
            title={project.title}
            description={project.description}
            dates={project.dates}
            tags={project.technologies}
            image={project.image}
            video={project.video}
            links={project.links}
          />
        </BlurFade>
      ))}
    </section>
  );
}
