import type { Metadata } from "next";

import { MAIN_DATA } from "@/data/main-data";

export const metadata: Metadata = {
  title: {
    default: `Notes`,
    template: `%s • ${MAIN_DATA.name}`,
  },
};

export default function NotesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
