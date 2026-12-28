import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-foreground text-background",
  secondary: "bg-surface text-foreground",
  accent: "bg-accent text-accent-foreground",
} as const;

const sizes = {
  sm: "h-9 px-3",
  md: "h-12 px-6",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/**
 * Shared "pressable" styling: hard border + offset shadow that collapses on
 * hover and press, so the control physically sinks into the page.
 * (Tailwind v4 only applies `hover:` on devices that support hover.)
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
}: ButtonStyleOptions = {}) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-sm border-[1.5px] border-line",
    "font-mono text-label uppercase shadow-hard-sm",
    "transition-[translate,box-shadow,background-color,border-color,color] duration-200 ease-out-expo",
    "hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
  );
}

/* ---- Button (actions) ---------------------------------------------------- */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleOptions;

/** Use for in-page actions. For navigation, use `ButtonLink`. */
export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}

/* ---- ButtonLink (navigation) --------------------------------------------- */

type ButtonLinkProps = ComponentProps<typeof Link> &
  ButtonStyleOptions & {
    /** Opens in a new tab with safe `rel` and an accessible hint. */
    external?: boolean;
  };

export function ButtonLink({
  variant,
  size,
  external = false,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(buttonStyles({ variant, size }), className)}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    >
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden="true" className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </Link>
  );
}
