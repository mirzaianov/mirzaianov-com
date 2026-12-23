"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import React, { useRef } from "react";
import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

interface DockProps extends VariantProps<typeof dockVariants> {
  className?: string;
  magnification?: number;
  distance?: number;
  children: React.ReactNode;
}

interface DockContextValue {
  mousex: MotionValue<number>;
  magnification: number;
  distance: number;
}

const DEFAULT_MAGNIFICATION = 60;
const DEFAULT_DISTANCE = 140;

const DockContext = React.createContext<DockContextValue | null>(null);

const dockVariants = cva(
  "mx-auto flex h-full w-max items-end rounded-2xl border p-2"
);

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  (
    {
      className,
      children,
      magnification = DEFAULT_MAGNIFICATION,
      distance = DEFAULT_DISTANCE,
      ...props
    },
    ref
  ) => {
    const mousex = useMotionValue(Infinity);

    const contextValue = React.useMemo(
      () => ({ mousex, magnification, distance }),
      [mousex, magnification, distance]
    );

    return (
      <DockContext.Provider value={contextValue}>
        <motion.div
          ref={ref}
          onMouseMove={(e) => mousex.set(e.pageX)}
          onMouseLeave={() => mousex.set(Infinity)}
          {...props}
          className={cn(dockVariants({ className }))}
        >
          {children}
        </motion.div>
      </DockContext.Provider>
    );
  }
);

Dock.displayName = "Dock";

interface DockIconProps {
  size?: number;
  magnification?: number;
  distance?: number;
  mousex?: MotionValue<number>;
  className?: string;
  children?: React.ReactNode;
  props?: PropsWithChildren;
}

const DockIcon = ({
  magnification,
  distance,
  mousex,
  className,
  children,
  ...props
}: DockIconProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const localMousex = useMotionValue(Infinity);
  const dock = React.useContext(DockContext);

  const activeMousex = mousex ?? dock?.mousex ?? localMousex;

  const activeMagnification =
    magnification ?? dock?.magnification ?? DEFAULT_MAGNIFICATION;

  const activeDistance = distance ?? dock?.distance ?? DEFAULT_DISTANCE;

  const distanceCalc = useTransform(activeMousex, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };

    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceCalc,
    [-activeDistance, 0, activeDistance],
    [40, activeMagnification, 40]
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn(
        "flex aspect-square cursor-pointer items-center justify-center rounded-2xl",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

DockIcon.displayName = "DockIcon";

export { Dock, DockIcon };
