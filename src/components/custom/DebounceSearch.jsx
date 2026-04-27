import React, { useCallback, useState } from "react";
import debounce from "lodash.debounce";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const DebounceSmallSearchInput = ({
  handleSearchChange,
  placeholder = "Search...",
  className,
  ...props
}) => {
  const [inputValue, setInputValue] = useState("");

  const debouncedSearch = useCallback(
    debounce((value) => {
      handleSearchChange(value);
    }, 300),
    [handleSearchChange]
  );

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    debouncedSearch(value);
  };

  return (
    <div className="relative w-full">
      {/* Search Icon */}
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        size={16}
      />

      {/* Input */}
      <input
        type="search"
        name="search"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        {...props}
        className={cn("w-full pl-9 pr-4 h-9 text-sm rounded-md border border-input bg-transparent text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:border-[0.5px] focus:border-ring", className)}
      />
    </div>
  );
};

export default DebounceSmallSearchInput;
