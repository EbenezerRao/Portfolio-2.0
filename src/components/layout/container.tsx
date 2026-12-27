import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "nav";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  /** Semantic element to render. Defaults to `div`. */
  as?: ContainerElement;
};

/** Centred page frame: max width and responsive horizontal gutters. */
export function Container({
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full max-w-page px-5 sm:px-8 lg:px-10", className)}
      {...props}
    />
  );
}
