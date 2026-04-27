import { useLayoutEffect } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
export default function AppLayout({ title, children }) {
  useLayoutEffect(() => {
    document.title = `InteliSparkz - ${title}`;
  });
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="md:peer-data-[variant=inset]:border border-border/80">
        <AppHeader fixed />
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-4">{children}</div>
          <div className="text-center text-sm text-primary px-2 pb-3">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold">DCWAccounting</span>. Powered by{" "}
            <span className="font-semibold">InteliSparkz</span>. All rights
            reserved.
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
