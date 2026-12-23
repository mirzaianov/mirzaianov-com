import BlurFade from "@/components/magicui/blur-fade";

interface Language {
  name: string;
  level: string;
}

interface Props {
  languages: readonly Language[];
}

const BLUR_FADE_DELAY = 0.04;

export default function Languages({ languages }: Props) {
  return (
    <BlurFade delay={BLUR_FADE_DELAY * 20}>
      <article className="flex flex-col gap-2">
        <header className="text-xl leading-[1.2] font-bold uppercase">
          Languages
        </header>
        <ul className="flex flex-col">
          {languages.map((language) => (
            <li key={language.name} className="flex items-center gap-1">
              <div className="flex min-w-[62px] items-center gap-[2px]">
                <p>•</p>
                <p className="uppercase">{language.name}</p>
              </div>
              <p>-</p>
              <p className="truncate">{language.level}</p>
            </li>
          ))}
        </ul>
      </article>
    </BlurFade>
  );
}
