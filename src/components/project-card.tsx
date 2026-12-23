import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import rehypeExternalLinks from "rehype-external-links";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
    self?: boolean;
  }[];
  className?: string;
  self?: boolean;
}

export const ProjectCard = ({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  links,
  className,
  self = false,
}: Props) => (
  <Card className="hover:shadow-primary/20 flex h-full flex-col overflow-hidden border transition-all duration-300 ease-out hover:shadow-lg">
    <Link
      href={href || "#"}
      rel="noopener noreferrer"
      target={self ? "_self" : "_blank"}
      className={cn("block cursor-pointer", className)}
    >
      {video && (
        // needed because random black line at bottom of video
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none mx-auto h-40 w-full object-cover object-top"
        />
      )}
      {image && (
        <Image
          src={image}
          alt={title}
          width={500}
          height={300}
          className="h-40 w-full overflow-hidden object-cover object-top"
        />
      )}
    </Link>
    <CardHeader className="px-2">
      <div className="space-y-1">
        <CardTitle className="mt-1 text-base">{title}</CardTitle>
        <time className="font-sans text-xs">{dates}</time>
        <div className="hidden font-sans text-xs underline print:visible">
          {link?.replace("https://", "").replace("www.", "").replace("/", "")}
        </div>
        <div className="prose text-muted-foreground dark:prose-invert max-w-full font-sans text-xs text-pretty">
          <Markdown
            rehypePlugins={[[rehypeExternalLinks, { target: "_blank" }]]}
          >
            {description}
          </Markdown>
        </div>
      </div>
    </CardHeader>
    <CardContent className="mt-auto flex flex-col px-2">
      {tags && tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {tags?.map((tag) => (
            <Badge
              className="px-1.5 py-0.5 text-xs"
              variant="secondary"
              key={tag}
            >
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </CardContent>
    <CardFooter className="px-2 pb-2">
      {links && links.length > 0 && (
        <div className="flex flex-row flex-wrap items-start gap-1">
          {links?.map((projectLink, idx) => (
            <Link
              href={projectLink?.href}
              key={idx}
              rel="noopener noreferrer"
              target={projectLink?.self ? "_self" : "_blank"}
            >
              <Badge
                key={idx}
                className="flex cursor-pointer gap-2 px-2 py-1 text-xs"
              >
                {projectLink.icon}
                {projectLink.type}
              </Badge>
            </Link>
          ))}
        </div>
      )}
    </CardFooter>
  </Card>
);
