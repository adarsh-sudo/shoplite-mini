// Class strings for the three button tiers, shared by <Button> and by <Link>s
// that should look like buttons (so a link is never nested inside a button).
// Tiers: primary = the one main action, secondary = alternative, danger = destructive.
const base =
  "inline-flex items-center justify-center gap-2 rounded-md border font-bold leading-none whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform] duration-120 ease-out " +
  "active:scale-[0.97] " +
  "disabled:cursor-not-allowed disabled:border-line disabled:bg-sunken disabled:text-ink-soft disabled:active:scale-100";

const variants = {
  primary:
    "border-brand bg-brand text-on-brand hover:border-brand-hover hover:bg-brand-hover active:bg-brand-active",
  secondary:
    "border-line-strong bg-surface text-ink hover:bg-support",
  danger:
    "border-danger bg-surface text-danger hover:bg-danger-subtle",
};

// Both sizes clear the 44px touch target
const sizes = {
  md: "min-h-11 px-4 text-base",
  lg: "min-h-12 px-6 text-lg",
};

export function buttonClass(variant = "primary", size = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}
