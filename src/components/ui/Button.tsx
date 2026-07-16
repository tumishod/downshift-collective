import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href: string;
  children: React.ReactNode;
}

const variants = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-400 shadow-lg shadow-brand-500/25",
  secondary: "bg-surface-800 text-white hover:bg-surface-700 border border-surface-700",
  outline:
    "border border-brand-500/50 text-brand-400 hover:bg-brand-500/10 hover:border-brand-400",
  ghost: "text-surface-300 hover:text-white hover:bg-white/5",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
