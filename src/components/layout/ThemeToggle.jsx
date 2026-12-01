import { useTheme } from "../../hooks/useTheme";
import { MoonIcon, SunIcon } from "../ui/icons";

// Shows the theme you would switch to, and its label says so
function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const next = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? SunIcon : MoonIcon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="inline-flex size-11 items-center justify-center rounded-sm text-ink-soft transition-[background-color,color,transform] duration-120 ease-out hover:bg-support hover:text-ink active:scale-[0.97]"
    >
      <Icon />
    </button>
  );
}

export default ThemeToggle;
