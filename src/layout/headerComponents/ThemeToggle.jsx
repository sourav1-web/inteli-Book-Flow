import { useTheme } from "@/context/theme-provider";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { flushSync } from "react-dom";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const ref = useRef(null);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = async () => {
    const isDark = resolvedTheme === "dark";
    const nextTheme = isDark ? "light" : "dark";

    if (
      !ref.current ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    await document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    }).ready;

    const { top, left, width, height } = ref.current.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const right = window.innerWidth - left;
    const bottom = window.innerHeight - top;
    const maxRadius = Math.hypot(Math.max(left, right), Math.max(top, bottom));

    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${maxRadius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: 500,
        easing: "ease-in-out",
        pseudoElement: "::view-transition-new(root)",
      }
    );
  };

  if (!mounted) return null;

  return (
    <HoverBorderGradient
      ref={ref}
      containerClassName="rounded-lg"
      as="button"
      className="bg-background rounded-lg h-8 w-8 inline-flex items-center justify-center p-0 border border-border shadow-sm cursor-pointer"
      onClick={toggleTheme}
    >
      {resolvedTheme === "light" ? (
        <Moon className="h-4 w-4 text-black hover:text-blue-500 transition-colors duration-300" />
      ) : (
        <Sun className="h-4 w-4 text-yellow-300 hover:text-yellow-400 transition-colors duration-300" />
      )}
    </HoverBorderGradient>
  );
}
