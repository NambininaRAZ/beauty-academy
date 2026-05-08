import Link from "next/link";
import { type ComponentProps, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

type Props = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "className" | "children">;

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kb-pink/30 focus-visible:ring-offset-2 focus-visible:ring-offset-kb-cream disabled:opacity-60 disabled:pointer-events-none";

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-sm",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-kb-pink text-white shadow-[0_10px_30px_rgba(204,113,135,0.20)] hover:bg-kb-pink-600 hover:shadow-[0_14px_34px_rgba(204,113,135,0.24)] active:translate-y-[1px]",
  secondary:
    "border border-black/10 bg-white/70 text-kb-ink backdrop-blur hover:bg-white active:translate-y-[1px]",
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  leftIcon,
  className,
  children,
  ...props
}: Props) {
  return (
    <Link
      {...props}
      className={[base, sizes[size], variants[variant], className]
        .filter(Boolean)
        .join(" ")}
    >
      {leftIcon}
      <span>{children}</span>
    </Link>
  );
}
