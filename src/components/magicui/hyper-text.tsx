"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Variants } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface HyperTextProps {
  text: string;
  duration?: number;
  framerProps?: Variants;
  className?: string;
  animateOnLoad?: boolean;
}

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const DEFAULT_FRAMER_PROPS: Variants = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  start: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 3 },
};

const getRandomInt = (max: number) => Math.floor(Math.random() * max);

const resolveLetter = (
  letter: string,
  index: number,
  targetText: string,
  progress: number
) => {
  if (letter === " ") {
    return letter;
  }

  if (index <= progress) {
    return targetText[index];
  }

  return alphabets[getRandomInt(26)];
};

export default function HyperText({
  text,
  duration = 800,
  framerProps = DEFAULT_FRAMER_PROPS,
  className,
  animateOnLoad = true,
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState(text.split(""));
  const [triggerCount, setTriggerCount] = useState(0);
  const interations = useRef(0);
  const isFirstRender = useRef(true);

  const triggerAnimation = () => {
    interations.current = 0;
    setTriggerCount((count) => count + 1);
  };

  useEffect(() => {
    if (triggerCount === 0 && !animateOnLoad && isFirstRender.current) {
      isFirstRender.current = false;

      return;
    }

    const interval = setInterval(
      () => {
        if (interations.current < text.length) {
          setDisplayText((t) =>
            t.map((l, i) => resolveLetter(l, i, text, interations.current))
          );
          interations.current += 0.1;
        } else {
          clearInterval(interval);
        }
      },
      duration / (text.length * 10)
    );

    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, [text, duration, triggerCount, animateOnLoad]);

  return (
    <div
      className="flex scale-100 cursor-default overflow-hidden"
      onMouseEnter={triggerAnimation}
    >
      <AnimatePresence>
        {displayText.map((letter, i) => (
          <motion.h1
            key={i}
            className={cn("font-sans", letter === " " ? "w-3" : "", className)}
            {...framerProps}
          >
            {letter.toUpperCase()}
          </motion.h1>
        ))}
      </AnimatePresence>
    </div>
  );
}
