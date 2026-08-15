import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "inverse" | "inverse-secondary";

type Size = "sm" | "md";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

const sizeStyles: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-[15px]",
};

const variantStyles: Record<Variant, string> = {
  primary: "rounded-full bg-accent text-accent-contrast hover:bg-accent-active",
  secondary:
    "rounded-full border border-border bg-surface text-ink hover:border-border-strong",
  // アクセントカラー地のセクション(CTASection等)の上で使う反転バリアント
  inverse: "rounded-full bg-bg text-ink hover:bg-surface",
  "inverse-secondary":
    "rounded-full border border-accent-contrast/30 bg-transparent text-accent-contrast hover:border-accent-contrast",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", size = "md", className = "", ...rest } = props;
  const classes = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } =
      rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {props.children}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {props.children}
    </button>
  );
}
