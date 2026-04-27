import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { useLayout } from "@/context/layout-provider";
import MenuSearch from "./headerComponents/MenuSearch";
import { ThemeToggle } from "./headerComponents/ThemeToggle";
import Notification from "./headerComponents/Notification";
import { ProfileDropdown } from "./headerComponents/profile-dropdown";

export function AppHeader({ className, fixed, children, ...props }) {
  const [offset, setOffset] = useState(0);
  const { variant } = useLayout();
  useEffect(() => {
    const onScroll = () => {
      setOffset(document.body.scrollTop || document.documentElement.scrollTop);
    };

    // Add scroll listener to the body
    document.addEventListener("scroll", onScroll, { passive: true });

    // Clean up the event listener on unmount
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "z-50 h-16",
        fixed &&
          "sticky top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        offset > 10 && fixed
          ? "shadow-[0_2px_3px_-2px_rgba(0,0,0,0.2)]"
          : "shadow-none",
        variant == "inset" && offset < 10 && "rounded-t-xl",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "relative flex h-full items-center gap-3 p-4",
          offset > 10 &&
            fixed &&
            "after:absolute after:inset-x-0 after:-bottom-1 after:-z-10 after:h-px after:bg-background/20 after:blur-lg",
        )}
      >
        <SidebarTrigger variant="outline" className="md" />
        <div className="ms-auto flex items-center space-x-3">
          <MenuSearch />
          <ThemeToggle />
          <Notification />
          <ProfileDropdown />
        </div>{" "}
      </div>
    </header>
  );
}
