import React, { useEffect, useRef, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { X, ChevronDown, Search, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CustomSelect({
  options = [],
  selected = null,
  onSelect = () => {},
  placeholder = "Select...",
  isClearable = true,
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchRef = useRef(null);

  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        searchRef.current?.focus();
      }, 20);
    }
  }, [open]);

  const handleSelect = (option) => {
    onSelect(option);
    setSearchTerm("");
    setOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    onSelect(null);
    setSearchTerm("");
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          className={cn(
            "shadow-2xs border border-border hover:border-primary/80 rounded-lg px-3 py-2 text-sm flex justify-between items-center cursor-pointer relative w-fit min-w-[80px]",
            className
          )}
        >
          <span
            className={`truncate me-6 ${
              !selected ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            {selected ? selected?.label : placeholder}
          </span>
          <div className="flex items-center gap-1 absolute right-3">
            {selected && isClearable ? (
              <div className="rounded-full p-1 hover:bg-secondary">
                <X
                  size={12}
                  onClick={handleClear}
                  className="text-foreground cursor-pointer"
                />
              </div>
            ) : (
              <ChevronDown size={16} className="text-muted-foreground" />
            )}
          </div>
        </div>
      </PopoverTrigger>

      <PopoverContent
        side="bottom"
        align="end"
        className="p-0 z-50 w-[200px] overflow-hidden rounded-md"
      >
        <div className="flex items-center px-4 py-1 sticky top-0 border-b border-border z-10">
          <Search className="w-4 h-4 text-muted-foreground mr-1" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            className="w-full px-2 py-1 text-sm bg-transparent border-none focus:outline-none"
          />
        </div>

        <div className="max-h-60 overflow-auto p-1">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className="px-3 py-2 hover:bg-accent hover:text-accent-foreground text-sm cursor-pointer rounded-md flex justify-between items-center text-secondary-foreground"
              >
                {option.label}
                {selected?.value == option?.value && (
                  <Check className="text-muted-foreground w-4 h-4" />
                )}
              </div>
            ))
          ) : (
            <div className="p-2 text-sm text-muted-foreground text-center">
              No options found
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
