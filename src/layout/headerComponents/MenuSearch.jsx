import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CornerUpLeft, Search, Loader2 } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import debounce from "lodash.debounce";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";

export default function MenuSearch() {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    console.log("search");
  };

  const debouncedFetch = useCallback(debounce(handleSearch, 500), []);

  useEffect(() => {
    debouncedFetch(search);
  }, [search, debouncedFetch]);

  const handleSelect = (fileId) => {
    navigate(`/product/${fileId}`);
    setOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      // CTRL / CMD + K → Open
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }

      // ESC → Close
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isMobile ? (
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Search />
          </Button>
        ) : (
          <div className="flex items-center w-full max-w-sm rounded-lg shadow-sm  p-1 border border-border h-8 gap-2 bg-background transition-colors cursor-pointer">
            <Search className="w-4 h-4 text-muted-foreground ms-1" />
            <span className="flex-1 text-sm text-muted-foreground px-2">
              Search...
            </span>
            <span className="text-[10px] font-semibold bg-muted border border rounded-sm px-1.5 py-0.5">
              Ctrl+K
            </span>
          </div>
        )}
      </DialogTrigger>
      <DialogContent
        className="
        gap-0
           p-0
          [&>button]:hidden

        "
      >
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-3.5" />
            <input
              type="search"
              placeholder="Search files by Number, Name..."
              className="pl-9 pr-4 h-12 border-b w-full focus:outline-0 text-sm bg-transparent"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            {loading && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-primary size-4 animate-spin" />
            )}
          </div>
        </div>

        <ScrollArea className="h-[60vh] w-full">
          <div className="pt-3 space-y-3 pb-3">
            {data.length > 0 ? (
              data.map((item) => (
                <div
                  key={file.id}
                  className="flex items-center gap-3 p-3 rounded-lg border hover:bg-muted/40 cursor-pointer transition-colors w-[95%] mx-auto"
                  onClick={() => handleSelect(item?.id)}
                >
                  <div className="size-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <CornerUpLeft className="size-4 text-primary" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-tight truncate">
                      {item?.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {item?.file_number}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-sm text-muted-foreground py-10 flex flex-col items-center gap-2">
                <Search className="size-8 opacity-20" />
                <span>
                  {search
                    ? "No items found matching your query"
                    : "Type to search items..."}
                </span>
              </div>
            )}
          </div>
        </ScrollArea>

        <DialogFooter className="border-t p-3 flex justify-end">
          <div className="flex gap-1 items-center border-s ps-2 text-xs text-muted-foreground font-medium">
            <span>Click to open</span> <span className="mx-1">•</span>
            <span className="px-1.5 py-0.5 border rounded bg-muted">
              Esc
            </span>{" "}
            <span>to exit</span>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
