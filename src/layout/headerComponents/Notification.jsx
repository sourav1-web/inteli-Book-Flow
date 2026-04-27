import React, { useEffect, useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  CircleAlert,
  Loader,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn, formatLastSeen } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { setNotifications, setUnreadCount } from "@/store/AuthSlice";

import debounce from "lodash.debounce";
import { Skeleton } from "@/components/ui/skeleton";

const NotificationItem = ({ notification }) => {
  return (
    <div
      className={cn(
        "relative flex gap-3 p-3 transition-colors hover:bg-accent/50 cursor-pointer",
        notification.is_read ? "opacity-60" : "bg-primary/[0.03]",
      )}
    >
      <div className="flex-shrink-0 pt-0.5">
        <CircleAlert
          className={cn(
            "h-4 w-4",
            notification?.is_read ? "text-muted-foreground" : "text-orange-500",
          )}
        />
      </div>

      <div className="flex-1 space-y-0.5 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[13px] font-semibold truncate leading-tight">
            # {notification?.incident_code}
          </h4>
          <span className="text-[10px] text-muted-foreground whitespace-nowrap">
            {formatLastSeen(notification?.created_at)}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <p className="flex-1 text-[12px] text-muted-foreground line-clamp-2 leading-snug">
            {notification?.message}
          </p>
          {!notification?.is_read && (
            <span className="mt-1 top-4 h-1.5 w-1.5 rounded-full bg-primary" />
          )}
        </div>
      </div>
    </div>
  );
};

const Notification = () => {
  const dispatch = useDispatch();
  const [fetchLoading, setFetchLoading] = useState(false);
  const [markLoading, setMarkLoading] = useState(false);
  const [data, setData] = useState([]);
  const notifications = useSelector((state) => state.auth?.notifications || []);
  const unreadCount = useSelector((state) => state.auth?.unreadCount || 0);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const [hasMoreNotification, setHasMoreNotification] = useState(false);
  const [param, setParam] = useState({
    page: 1,
    page_size: 20,
  });
  // useEffect(() => {
  //   if (isAllOpen) {
  //     getData();
  //   } else {
  //     setParam({
  //       page: 1,
  //       page_size: 20,
  //     });
  //   }
  // }, [isAllOpen]);

  // useEffect(() => {
  //   if (isAllOpen) {
  //     getData();
  //   }
  // }, [param]);

  // const getData = () => {
  //   setFetchLoading(true);
  //   getNotificationApi(param)
  //     .then((res) => {
  //       setHasMoreNotification(res?.data?.is_next);
  //       const newNotifications = res?.data?.results?.notifications || [];
  //       if (param.page === 1) {
  //         setData(newNotifications);
  //       } else {
  //         setData((prev) => [...prev, ...newNotifications]);
  //       }
  //     })
  //     .catch((err) => {
  //       toast.error(
  //         err?.response?.data?.message ||
  //           err?.response?.data?.error ||
  //           "Failed to fetch notication",
  //       );
  //     })
  //     .finally(() => {
  //       setFetchLoading(false);
  //     });
  // };

  // const handleMarkReadAll = () => {
  //   setMarkLoading(true);
  //   markAsReadNotificationAPi()
  //     .then((res) => {
  //       toast.success("Mark as read successfully");
  //       dispatch(setNotifications([]));
  //       dispatch(setUnreadCount(0));
  //       if (isAllOpen) {
  //         setIsAllOpen(false);
  //       }
  //       if (isNotifyOpen) {
  //         setIsNotifyOpen(false);
  //       }
  //     })
  //     .catch((err) => {
  //       toast.error(
  //         err?.response?.data?.message ||
  //           err?.response?.data?.error ||
  //           "Try again later",
  //       );
  //     })
  //     .finally(() => setMarkLoading(false));
  // };

  const handleScroll = debounce((e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;

    const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50;

    if (
      isNearBottom &&
      hasMoreNotification &&
      !fetchLoading &&
      scrollHeight > clientHeight
    ) {
      setParam((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  }, 200);

  return (
    <div className="flex items-center">
      <Popover open={isNotifyOpen} onOpenChange={setIsNotifyOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="relative h-8 w-8 rounded-lg shadow-sm border-border hover:bg-accent transition-colors overflow-visible"
          >
            <Bell className="h-4 w-4 text-primary" />
            <AnimatePresence>
              {unreadCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground shadow-sm ring-3 ring-background"
                >
                  {unreadCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-[340px] p-0 overflow-hidden shadow-xl border-border bg-background"
          align="end"
          sideOffset={8}
        >
          <div className="flex flex-col max-h-[450px]">
            {/* Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b bg-muted/20">
              <span className="text-sm font-bold">Notifications</span>
              <Button
                variant="ghost"
                size="sm"
                className="text-[11px] font-semibold"
                // onClick={handleMarkReadAll}
                disabled={unreadCount === 0 || markLoading}
              >
                Mark as read
                <CheckCheck className="h-2 w-2" />
              </Button>
            </div>

            {/* List */}
            <ScrollArea className="h-80">
              <div className="divide-y divide-border/50">
                {notifications?.length == 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-xs text-muted-foreground">
                      No new notifications
                    </p>
                  </div>
                ) : (
                  notifications
                    ?.slice(0, 6)
                    .map((n) => (
                      <NotificationItem key={n.id} notification={n} />
                    ))
                )}
                {notifications?.length > 6 && (
                  <div className="px-4 py-2 text-center text-[10px] text-muted-foreground bg-muted/10 border-t">
                    And {notifications?.length - 6} more alerts
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Footer */}
            <div className="p-2 border-t bg-muted/20">
              <Button
                variant="ghost"
                className="w-full h-8 text-[11px] font-bold gap-1 group"
                onClick={() => {
                  setIsNotifyOpen(false);
                  setIsAllOpen(true);
                }}
              >
                View All Activity
                <ChevronRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
      <Dialog open={isAllOpen} onOpenChange={setIsAllOpen}>
        <DialogContent className="p-0 gap-0 [&>button]:hidden">
          <DialogHeader className="px-5 py-4 border-b bg-muted/30">
            <DialogTitle className="flex items-center justify-between text-base">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4 text-primary" />
                Notification History
              </div>
              <Badge variant="outline" className="text-[10px]">
                {data?.length} Alerts
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="h-[50vh] overflow-y-auto" onScroll={handleScroll}>
            <div className="divide-y divide-border/80">
              {data.map((n) => (
                <NotificationItem key={n.id} notification={n} />
              ))}
            </div>
            {fetchLoading && (
              <div className="divide-y divide-border/80">
                <div className="flex justify-between p-4 gap-2">
                  <div className="flex gap-2 flex-1">
                    <Skeleton className="size-3 rounded" />
                    <div className="space-y-1 flex-1">
                      <Skeleton className="h-1 w-full" />
                      <Skeleton className="h-1 w-full" />
                    </div>
                  </div>
                  <Skeleton className="h-1 w-3" />
                </div>
                <div className="flex justify-between p-4 gap-2">
                  <div className="flex gap-2 flex-1">
                    <Skeleton className="size-3 rounded" />
                    <div className="space-y-1 flex-1">
                      <Skeleton className="h-1 w-full" />
                      <Skeleton className="h-1 w-full" />
                    </div>
                  </div>
                  <Skeleton className="h-1 w-3" />
                </div>
              </div>
            )}
          </div>
          <div className="px-5 py-3 border-t bg-muted/30 flex justify-between items-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-[11px] font-semibold"
              // onClick={handleMarkReadAll}
              disabled={unreadCount === 0 || markLoading}
            >
              Mark as all read
              <CheckCheck className="h-2 w-2" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-xs font-semibold"
              onClick={() => setIsAllOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Notification;
