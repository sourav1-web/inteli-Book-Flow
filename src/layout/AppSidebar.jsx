import { useLayout } from "@/context/layout-provider";
import { useDirection } from "@/context/direction-provider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useTheme } from "@/context/theme-provider";
import { sidebarData } from "./sidebarComponents/sidebar-data";
import { NavUser } from "./sidebarComponents/nav-user";
import { NavGroup } from "./sidebarComponents/nav-group";
import { useSelector } from "react-redux";

export function AppSidebar() {
  const user=useSelector((state) => state.auth?.user);
  const { resolvedTheme: theme } = useTheme();
  const { collapsible, variant } = useLayout();
  const { dir } = useDirection();
  return (
    <Sidebar
      collapsible={collapsible}
      variant={variant}
      side={dir === "rtl" ? "right" : "left"}
    >
      <SidebarHeader className="">
        <div className="flex justify-center items-center gap-1.5 pt-2">
          <img
            src={
              theme === "dark"
                ? "/images/dark-logo.png"
                : "/images/light-logo.png"
            }
            alt="Logo"
            className="h-9 group-data-[state=expanded]:h-9.5 object-contain  drop-shadow-md group-data-[state=expanded]:ms-0"
          />
          <span className="hidden group-data-[state=expanded]:inline-block">
            <img
              src={
                theme === "dark"
                  ? "/images/dark-text.png"
                  : "/images/light-text.png"
              }
              alt="Text Logo"
              className="h-8.5 object-contain drop-shadow-md"
            />
          </span>
          <span className="inline-block md:hidden">
            <img
              src={
                theme === "dark"
                  ? "/images/dark-text.png"
                  : "/images/light-text.png"
              }
              alt="Text Logo"
              className="h-[30px] object-contain drop-shadow-md"
            />
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {sidebarData?.filter((data) => data?.permission?.includes(user?.role?.toLowerCase())).map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>

      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
