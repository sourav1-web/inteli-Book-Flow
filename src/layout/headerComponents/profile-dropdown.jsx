import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../components/ui/alert-dialog";
import { Loader, LogOut, Settings, UserPen } from "lucide-react";
import { ConfigDrawer } from "./config-drawer";
import { getInitials } from "@/lib/utils";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/AuthSlice";
import { logoutApi } from "@/service/authService";
import { toast } from "react-toastify";

export function ProfileDropdown() {
  const user =useSelector((state) => state.auth.user);
  const [open, setOpen] = useState(false);
  const [themeSheet, setThemeSheet] = useState(false);
  const dispatch = useDispatch();
  const [logOutLoading, setLogOutLoading] = useState(false);
  const handleLogout = () => {
    setLogOutLoading(true);
    logoutApi()
      .then((res) => {
        dispatch(logout());
        setOpen(false);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to logout",
        );
      })
      .finally(() => {
        setLogOutLoading(false);
      });
    return;
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex gap-2 items-center cursor-pointer">
            <Avatar className="h-8 w-8 rounded-lg shadow-sm">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="rounded-lg">
                {getInitials("Super Admin")}
              </AvatarFallback>
            </Avatar>
            {/* <div className="flex flex-col">
                <span className="text-darker font-semibold">
                  {user?.fullname || "-"}
                </span>
                <span className="text-xs text-dark">{user?.email || "-"}</span>
              </div> */}
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-[200px] max-w-[400px]">
          <div className="flex gap-3 items-center px-1 py-1.5">
            <Avatar className="h-9 w-9 rounded-lg">
              <AvatarImage src="httpss://github.com/shadcn.png" />
              <AvatarFallback className="rounded-lg">
                {getInitials(user?.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-darker font-semibold text-sm">
                {user?.name}
              </span>
              <span className="text-xs dark">{user?.role?.replace("_", " ")}</span>
            </div>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              My Profile{" "}
              <DropdownMenuShortcut>
                <UserPen className="h-4 w-4" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setThemeSheet(true)}>
              Theme Setting
              <DropdownMenuShortcut>
                <Settings className="h-4 w-4" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() => {
              setOpen(true);
            }}
            className="
                data-[highlighted]:bg-destructive/10 
                data-[highlighted]:text-destructive
                text-destructive
                cursor-pointer
              "
          >
            Sign out
            <DropdownMenuShortcut>
              <LogOut className="h-4 w-4 text-destructive" />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently logout your
              account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button
              onClick={() => {
                handleLogout();
              }}
              disabled={logOutLoading}
              className="flex items-center gap-2"
            >
              {logOutLoading && <Loader className="animate-spin" size={15} />}
              Continue
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <ConfigDrawer open={themeSheet} onClose={() => setThemeSheet(false)} />
    </>
  );
}
