import { CourseCard } from "@/components/course-card";
import BlurFade from "@/components/magicui/blur-fade";
import { COURSES_DATA } from "@/data/courses-data";

const BLUR_FADE_DELAY = 0.04;

export default function CoursesList({ limit = Infinity }: { limit?: number }) {
  return (
    <BlurFade delay={BLUR_FADE_DELAY * 14}>
      <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
        {COURSES_DATA.list
          .filter((course) => course.active)
          .slice(0, limit)
          .map((course, id) => (
            <BlurFade
              key={course.title + course.date}
              delay={BLUR_FADE_DELAY * 15 + id * 0.05}
            >
              <CourseCard
                title={course.title}
                description={course.description}
                source={course.source}
                author={course.author}
                active={course.active}
                date={course.date}
                image={course.image}
                links={course.links}
              />
            </BlurFade>
          ))}
      </ul>
    </BlurFade>
  );
}
