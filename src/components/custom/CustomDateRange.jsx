"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  eachMonthOfInterval,
  eachYearOfInterval,
  endOfYear,
  startOfYear,
  format,
  isAfter,
  isBefore,
  isWithinInterval,
  startOfMonth,
  endOfMonth,
  subDays,
  subMonths,
} from "date-fns";
import {
  ChevronDownIcon,
  Calendar as CalendarIcon,
  X,
  CalendarDays,
} from "lucide-react";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { ScrollArea } from "../ui/scroll-area";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "../ui/popover";
import { cn } from "@/lib/utils";

export default function CustomDateRange({
  value,
  onChange,
  minDate = new Date(1980, 0, 1),
  maxDate = new Date(new Date().getFullYear() + 30, 11, 31),
  placeholder = "Select date range",
  disabled = false,
  rangeOption = [],
  className,
}) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(value?.from || new Date());
  const [date, setDate] = useState(value || { from: undefined, to: undefined });
  const [isYearView, setIsYearView] = useState(false);

  useEffect(() => {
    if (open) {
      setDate(value || { from: undefined, to: undefined });
    }
  }, [open]);
  const years = eachYearOfInterval({
    start: startOfYear(minDate),
    end: endOfYear(maxDate),
  });

  // Date presets
  const today = new Date();
  const yesterday = subDays(today, 1);

  const presets = {
    today: { label: "Today", value: { from: today, to: today } },
    yesterday: {
      label: "Yesterday",
      value: { from: yesterday, to: yesterday },
    },
    last7Days: {
      label: "Last 7 days",
      value: { from: subDays(today, 6), to: today },
    },
    last15Days: {
      label: "Last 15 days",
      value: { from: subDays(today, 14), to: today },
    },
    lastMonth: {
      label: "Last Month",
      value: {
        from: startOfMonth(subMonths(today, 1)),
        to: endOfMonth(subMonths(today, 1)),
      },
    },
    thisMonth: {
      label: "This Month",
      value: { from: startOfMonth(today), to: today },
    },
    last3Months: {
      label: "Last 3 Months",
      value: {
        from: startOfMonth(subMonths(today, 3)),
        to: endOfMonth(subMonths(today, 1)),
      },
    },
    last6Months: {
      label: "Last 6 Months",
      value: {
        from: startOfMonth(subMonths(today, 6)),
        to: endOfMonth(subMonths(today, 1)),
      },
    },
    lastYear: {
      label: "Last Year",
      value: {
        from: startOfYear(subMonths(today, 12)),
        to: endOfYear(subMonths(today, 12)),
      },
    },
  };
  // Display text
  const displayValue = () => {
    if (!value?.from) return placeholder;

    if (value?.from && !value?.to) {
      return `${format(value.from, "yyyy-MM-dd")} to ...`;
    }

    return `${format(value.from, "yyyy-MM-dd")} to ${format(
      value.to,
      "yyyy-MM-dd",
    )}`;
  };

  // Handle selection
  const handleSelect = (selectedRange) => {
    setDate(selectedRange);

    // Helper: format date to YYYY-MM-DD
    const formatDate = (date) => {
      if (!date) return "";
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    let formattedRange = selectedRange;

    // Handle both single date and date range objects
    if (selectedRange?.from && selectedRange?.to) {
      formattedRange = {
        from: formatDate(selectedRange.from),
        to: formatDate(selectedRange.to),
      };
    } else if (selectedRange instanceof Date) {
      formattedRange = formatDate(selectedRange);
    } else if (selectedRange?.from) {
      formattedRange = { from: formatDate(selectedRange.from) };
    }

    // Trigger parent callback
    onChange?.(formattedRange);
  };

  // Preset click
  const handlePreset = (range) => {
    // Helper: format date to YYYY-MM-DD
    const formatDate = (date) => {
      if (!date) return "";
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    // Convert preset range to formatted range
    const formattedRange = {
      from: formatDate(range.from),
      to: formatDate(range.to),
    };

    // Update state with actual Date objects for UI
    setDate(range);
    setMonth(range.to || range.from);

    // Pass formatted string values to parent
    onChange?.(formattedRange);

    // Close popover
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      {/* Trigger Field */}
      <PopoverTrigger asChild>
        <div
          disabled={disabled}
          onClick={() => setOpen(true)}
          className={cn(
            "shadow-2xs border border-border hover:border-primary/80 rounded-lg px-3 py-2 text-sm flex justify-between items-center gap-2 cursor-pointer relative w-full min-w-[100px] text-nowrap",
            !date?.from && "text-muted-foreground",
            className,
          )}
        >
          <span className="truncate">{displayValue()}</span>
          {value?.from ? (
            <div className="rounded-full p-1 bg-destructive/20">
              <X
                size={12}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange?.({ from: "", to: "" });
                  setOpen(false);
                }}
                className="text-destructive cursor-pointer"
              />
            </div>
          ) : (
            <CalendarDays className="ml-2 h-4 w-4 text-foreground" />
          )}
        </div>
      </PopoverTrigger>

      {/* Popover Content */}
      <PopoverContent
        className="w-fit p-0 pr-8 md:py-2 md:ps-2 md:pr-4 flex gap-1"
        align="start"
      >
        {/* Preset Shortcuts */}
        <ScrollArea className="hidden md:block h-68 w-[132px]">
          <div className="flex flex-col gap-3  border-r pr-2">
            {(rangeOption?.length > 0 ? rangeOption : Object.keys(presets)).map(
              (key) => {
                const preset = presets[key];
                if (!preset) return null;
                return (
                  <Button
                    key={key}
                    variant="outline"
                    size="sm"
                    onClick={() => handlePreset(preset.value)}
                  >
                    {preset.label}
                  </Button>
                );
              },
            )}
          </div>
        </ScrollArea>

        {/* Calendar */}
        <div className="w-fit">
          <Calendar
            mode="range"
            selected={date}
            onSelect={handleSelect}
            month={month}
            onMonthChange={setMonth}
            defaultMonth={new Date()}
            startMonth={minDate}
            endMonth={maxDate}
            className="overflow-hidden rounded-md p-2"
            classNames={{
              day: ({ date: d }) => {
                if (
                  date?.from &&
                  date?.to &&
                  isWithinInterval(d, { start: date.from, end: date.to })
                ) {
                  return "bg-blue-100  rounded-md";
                }
                return "";
              },
              month_caption: "ml-2.5 mr-4 justify-start",
              nav: "flex absolute w-fit right-0 items-center",
            }}
            components={{
              CaptionLabel: (props) => (
                <CaptionLabel
                  isYearView={isYearView}
                  setIsYearView={setIsYearView}
                  {...props}
                />
              ),
              MonthGrid: (props) => (
                <MonthGrid
                  className={props.className}
                  isYearView={isYearView}
                  setIsYearView={setIsYearView}
                  startDate={minDate}
                  endDate={maxDate}
                  years={years}
                  currentYear={month.getFullYear()}
                  currentMonth={month.getMonth()}
                  onMonthSelect={(selectedMonth) => {
                    setMonth(selectedMonth);
                    setIsYearView(false);
                  }}
                >
                  {props.children}
                </MonthGrid>
              ),
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}

/* ─────────────── Helper Components ─────────────── */
function MonthGrid({
  className,
  children,
  isYearView,
  setIsYearView,
  startDate,
  endDate,
  years,
  currentYear,
  currentMonth,
  onMonthSelect,
}) {
  const currentYearRef = useRef(null);
  const currentMonthButtonRef = useRef(null);
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    if (isYearView && currentYearRef.current && scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      );
      if (viewport) viewport.scrollTop = currentYearRef.current.offsetTop;
      setTimeout(() => {
        currentMonthButtonRef.current?.focus();
      }, 100);
    }
  }, [isYearView]);

  return (
    <div className="relative">
      <table className={className}>{children}</table>
      {isYearView && (
        <div className="bg-background absolute inset-0 z-20 -mx-2 -mb-2">
          <ScrollArea ref={scrollAreaRef} className="h-full">
            {years.map((year) => {
              const months = eachMonthOfInterval({
                start: startOfYear(year),
                end: endOfYear(year),
              });
              const isCurrentYear = year.getFullYear() === currentYear;

              return (
                <div
                  key={year.getFullYear()}
                  ref={isCurrentYear ? currentYearRef : undefined}
                >
                  <CollapsibleYear
                    title={year.getFullYear().toString()}
                    open={isCurrentYear}
                  >
                    <div className="grid grid-cols-3 gap-2">
                      {months.map((month) => {
                        const isDisabled =
                          isBefore(month, startDate) || isAfter(month, endDate);
                        const isCurrentMonth =
                          month.getMonth() === currentMonth &&
                          year.getFullYear() === currentYear;

                        return (
                          <Button
                            key={month.getTime()}
                            ref={
                              isCurrentMonth ? currentMonthButtonRef : undefined
                            }
                            variant={isCurrentMonth ? "default" : "outline"}
                            size="sm"
                            className="h-7"
                            disabled={isDisabled}
                            onClick={() => onMonthSelect(month)}
                          >
                            {format(month, "MMM")}
                          </Button>
                        );
                      })}
                    </div>
                  </CollapsibleYear>
                </div>
              );
            })}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}

function CaptionLabel({ children, isYearView, setIsYearView }) {
  return (
    <Button
      className="data-[state=open]:text-muted-foreground/80 -ms-2 flex items-center gap-2 text-sm font-medium hover:bg-transparent [&[data-state=open]>svg]:rotate-180"
      variant="ghost"
      size="sm"
      onClick={() => setIsYearView((prev) => !prev)}
      data-state={isYearView ? "open" : "closed"}
    >
      {children}
      <ChevronDownIcon
        size={16}
        className="text-muted-foreground/80 shrink-0 transition-transform duration-200"
        aria-hidden="true"
      />
    </Button>
  );
}

function CollapsibleYear({ title, children, open }) {
  return (
    <Collapsible className="border-t px-2 py-1.5" defaultOpen={open}>
      <CollapsibleTrigger asChild>
        <Button
          className="flex w-full justify-start gap-2 text-sm font-medium hover:bg-transparent [&[data-state=open]>svg]:rotate-180"
          variant="ghost"
          size="sm"
        >
          <ChevronDownIcon
            size={16}
            className="text-muted-foreground/80 shrink-0 transition-transform duration-200"
            aria-hidden="true"
          />
          {title}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden px-3 py-1 text-sm transition-all">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}
