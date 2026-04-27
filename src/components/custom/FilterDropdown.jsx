import React, { useState, useRef, useCallback, useMemo } from "react";
import { ListFilter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/* 
  Example of expected props:

  const dummyFilterSections = [
    {
      key: "status",
      label: "Status",
      options: [
        { label: "Full", value: "full" },
        { label: "Empty", value: "empty" },
        { label: "Issued", value: "issued" },
      ],
    },
    {
      key: "type",
      label: "Type",
      options: [
        { label: "Oxygen", value: "oxygen" },
        { label: "Argon", value: "argon" },
      ],
    },
  ];

  const dummyInitialFilter = {
    status: "",
    type: "",
  };

  onApply(filter)=>{
    setFilter(filter)
    setParam({...param,page:1})
    }

  onClear(filter)=>{
    setFilter(filter)
    setParam({...param,page:1})
    }

    getData=({...param,...filter})
*/
const FilterDropdown = ({ filterSections, initialFilter = {}, onApply, onClear, className = "" }) => {
  // Build a default empty filter from section keys
  const emptyFilter = useMemo(
    () =>
      filterSections.reduce((acc, section) => {
        acc[section.key] = "";
        return acc;
      }, {}),
    [filterSections]
  );

  // Working (draft) filter state
  const [filter, setFilter] = useState(() => ({ ...emptyFilter, ...initialFilter }));

  // Last committed (applied) filter — used to revert on cancel
  const committedFilter = useRef({ ...emptyFilter, ...initialFilter });

  const [activeFilterSection, setActiveFilterSection] = useState(
    filterSections[0]?.key || ""
  );
  const [filterDropDownOpen, setFilterDropDownOpen] = useState(false);

  // Toggle a filter value on/off
  const handleFilterSelect = useCallback((name, value) => {
    setFilter((prev) => ({
      ...prev,
      [name]: prev[name] === value ? "" : value,
    }));
  }, []);

  // Check if a filter value is active
  const isFilterActive = useCallback(
    (name, value) => filter[name] === value,
    [filter]
  );

  // Handle dropdown open/close — revert draft on close without apply
  const handleToggleFilterDropDown = (open) => {
    if (!open) {
      // Closing without Apply → revert to last committed state
      setFilter({ ...committedFilter.current });
    }
    setFilterDropDownOpen(open);
  };

  // Clear all filters
  const handleClearFilter = () => {
    const cleared = { ...emptyFilter };
    setFilter(cleared);
    committedFilter.current = cleared;
    setFilterDropDownOpen(false);
    onClear?.(cleared);
  };

  // Apply filters
  const handleApplyFilter = () => {
    committedFilter.current = { ...filter };
    setFilterDropDownOpen(false);
    onApply?.(filter);
  };

  // Total active filter count
  const filterCount = Object.values(filter).filter((v) => v !== "").length;

  // Per-section active count
  const getSectionCount = useCallback(
    (sectionKey, options) =>
      options.filter((item) => filter[sectionKey] === item.value).length,
    [filter]
  );

  return (
    <DropdownMenu open={filterDropDownOpen} onOpenChange={handleToggleFilterDropDown}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className={cn("relative overflow-visible size-7", className)}>
          <ListFilter className="size-3.5 text-foreground" />
          {filterCount > 0 && (
            <span className="ring-1 ring-background absolute top-0 right-0 flex px-1 py-0.3 bg-primary text-primary-foreground text-[8px] rounded-full justify-center items-center">
              {filterCount}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-78 p-0">
        <div className="flex">
          {/* LEFT PANEL */}
          <ScrollArea className="h-[250px] border-r w-[120px]  p-1">
            <div className="space-y-1">
              {filterSections.map((section) => {
                const count = getSectionCount(section.key, section.options);
                return (
                  <div
                    key={section.key}
                    onClick={() => setActiveFilterSection(section.key)}
                    className={`group flex items-center justify-between cursor-pointer px-2 py-1.5 rounded-md 
                    ${activeFilterSection === section.key
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted"
                      }
                  `}
                  >
                    <p className="text-xs font-medium truncate">{section.label}</p>
                    {count > 0 && (
                      <span className="text-[9px] bg-primary text-primary-foreground px-1 py-0.3 rounded-md">
                        {count}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          {/* RIGHT PANEL */}
          <ScrollArea className="h-[250px] w-full p-2 flex-1 ">
            <div>
              {filterSections.map(
                (section) =>
                  activeFilterSection === section.key && (
                    <div key={section.key}>
                      <p className="text-xs font-semibold text-muted-foreground mb-1">
                        {section.label}
                      </p>
                      <div className="space-y-1">
                        {section.options.map((option) => (
                          <div
                            key={option.value}
                            className="flex items-center gap-2 cursor-pointer hover:bg-muted/40 px-1.5 py-1 rounded"
                            onClick={() =>
                              handleFilterSelect(section.key, option.value)
                            }
                          >
                            <Checkbox
                              className="size-3.5"
                              checked={isFilterActive(section.key, option.value)}
                            />
                            <label className="text-[13px]">{option.label}</label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
              )}
            </div>
          </ScrollArea>
        </div>

        {/* FOOTER */}
        <div className="flex justify-between border-t p-3">
          <Button
            variant="outline"
            size="sm"
            className="w-24"
            onClick={handleClearFilter}
          >
            Clear
          </Button>
          <Button size="sm" className="w-24" onClick={handleApplyFilter}>
            Apply
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default FilterDropdown;
