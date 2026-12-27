"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export default function BackButton() {
  const router = useRouter();

  return (
    <Button
      onClick={() => router.back()}
      variant="secondary"
      className="group hover:bg-primary/10 gap-2 transition-all duration-300 hover:scale-105 sm:text-base sm:leading-[1.2]"
    >
      <ArrowLeft
        size={16}
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      />
      <p>Go back</p>
    </Button>
  );
}
