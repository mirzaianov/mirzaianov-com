import BlurFade from "@/components/magicui/blur-fade";

interface Props {
  resumeSkills: readonly string[];
}

const BLUR_FADE_DELAY = 0.04;

export default function Skills({ resumeSkills }: Props) {
  return (
    <BlurFade delay={BLUR_FADE_DELAY * 18}>
      <article className="flex cursor-default flex-col gap-2">
        <header className="text-xl leading-[1.2] font-bold uppercase">
          Skills
        </header>
        <ul className="flex flex-wrap gap-1">
          {resumeSkills.map((skill, index) => (
            <BlurFade key={skill} delay={BLUR_FADE_DELAY * 18 + index * 0.025}>
              <li
                key={skill}
                className="outline-primary hover:bg-foreground hover:text-background inline-block rounded-sm px-2 py-1 outline outline-1 -outline-offset-1 transition-colors duration-300"
              >
                {skill}
              </li>
            </BlurFade>
          ))}
        </ul>
      </article>
    </BlurFade>
  );
}
