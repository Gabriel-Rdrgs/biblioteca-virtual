"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
  type HTMLMotionProps,
} from "framer-motion";
import { useCallback, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Provider global leve (`LazyMotion` + `domAnimation`) com respeito automático
 * à preferência de movimento reduzido do sistema operacional.
 */
export function MotionProvider({ children }: { readonly children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 32,
  mass: 0.7,
};

export const SPRING_SMOOTH = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export const EASE_LUXURY = [0.22, 1, 0.36, 1] as const;

/** Entrada coreografada suave com leve elevação e nitidez progressiva. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  ...rest
}: {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly y?: number;
} & Omit<HTMLMotionProps<"div">, "children">) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, delay, ease: EASE_LUXURY }}
      className={className}
      {...rest}
    >
      {children}
    </m.div>
  );
}

/** Container para cascata de cartões com stagger fluido. */
export function StaggerGroup({
  children,
  className,
  stagger = 0.06,
}: {
  readonly children: ReactNode;
  readonly className?: string;
  readonly stagger?: number;
}) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  readonly children: ReactNode;
  readonly className?: string;
}) {
  return (
    <m.div
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.48, ease: EASE_LUXURY },
        },
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/**
 * Cartão tátil premium com foco radial que acompanha o ponteiro (spotlight),
 * borda especular sutil e elevação elástica no hover.
 */
export function SpotlightCard({
  children,
  className,
  glow = "gold",
}: {
  readonly children: ReactNode;
  readonly className?: string;
  readonly glow?: "gold" | "anatomy" | "histology" | "embryology" | "physiology" | "clinical";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--sy", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      data-glow={glow}
      className={cn("spotlight-card group relative isolate overflow-hidden", className)}
    >
      {children}
    </div>
  );
}
