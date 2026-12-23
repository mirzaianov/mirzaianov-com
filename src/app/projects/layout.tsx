import type { Metadata } from "next";

import { MAIN_DATA } from "@/data/main-data";

export const metadata: Metadata = {
  title: {
    default: `Projects`,
    template: `%s • ${MAIN_DATA.name}`,
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
