import React, { useState, useEffect, useRef } from "react";
import {
  eachMonthOfInterval,
  eachYearOfInterval,
  endOfYear,
  startOfYear,
  isAfter,
  isBefore,
  startOfDay,
  endOfDay,
} from "date-fns";
import { ChevronDownIcon, X, CalendarDays } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

/**
 * CustomCalender
 * value: Date | undefined
 * onChange: (date?: Date) => void
 * minDate?: Date
 * maxDate?: Date
 */
export default function CustomCalender({
  value,
  onChange,
  minDate = new Date(1980, 0, 1),
  maxDate = new Date(new Date().getFullYear() + 30, 11, 31),
  placeholder = "Select date",
  disabled = false,
  className,
}) {
  /** 🛠️ Helper to ensure we have a valid Date object */
  const parseDate = (val) => {
    if (!val) return undefined;
    const d = new Date(val);
    return isNaN(d.getTime()) ? undefined : d;
  };

  const [open, setOpen] = useState(false);
  const initialDate = parseDate(value);
  const [month, setMonth] = useState(initialDate || new Date());
  const [date, setDate] = useState(initialDate);
  const [isYearView, setIsYearView] = useState(false);

  /** 🔒 Normalize min / max (MANDATORY) */
  const normalizedMinDate = startOfDay(new Date(minDate));
  const normalizedMaxDate = endOfDay(new Date(maxDate));

  /** 🔄 Sync controlled value */
  useEffect(() => {
    const parsed = parseDate(value);
    setDate(parsed);
    if (parsed) setMonth(parsed);
  }, [value]);

  /** 📅 Years for year picker */
  const years = eachYearOfInterval({
    start: startOfYear(normalizedMinDate),
    end: endOfYear(normalizedMaxDate),
  });

  /** ✅ Day select handler */
  const handleSelect = (selected) => {
    if (!selected) return;
    setDate(selected);
    onChange?.(selected);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          className={cn(
            "w-full border rounded-lg px-3 py-2 text-sm flex justify-between items-center gap-3 cursor-pointer",
            !date && "text-muted-foreground",
            disabled && "opacity-50 pointer-events-none",
            className
          )}
        >
          {date && date instanceof Date && !isNaN(date.getTime())
            ? date.toLocaleDateString()
            : placeholder}

          {date ? (
            <div className="rounded-full p-1 bg-destructive/20">
              <X
                size={12}
                className="text-destructive cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  setDate(undefined);
                  onChange?.(undefined);
                  setOpen(false);
                }}
              />
            </div>
          ) : (
            <CalendarDays className="h-4 w-4" />
          )}
        </div>
      </PopoverTrigger>

      <PopoverContent className="w-fit p-0 pr-8">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleSelect}
          month={month}
          onMonthChange={setMonth}
          startMonth={normalizedMinDate}
          endMonth={normalizedMaxDate}
          fixedWeeks={true}
          disabled={(day) =>
            isBefore(day, normalizedMinDate) || isAfter(day, normalizedMaxDate)
          }
          className="rounded-md p-2"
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
                {...props}
                isYearView={isYearView}
                setIsYearView={setIsYearView}
                startDate={normalizedMinDate}
                endDate={normalizedMaxDate}
                years={years}
                currentYear={month.getFullYear()}
                currentMonth={month.getMonth()}
                onMonthSelect={(m) => {
                  setMonth(m);
                  setIsYearView(false);
                }}
              />
            ),
          }}
        />
      </PopoverContent>
    </Popover >
  );
}

/* ───────────────────────────── */
/* Helpers */
/* ───────────────────────────── */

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
  const currentMonthRef = useRef(null);
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    if (isYearView && currentYearRef.current && scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      viewport?.scrollTo({
        top: currentYearRef.current.offsetTop,
      });
      setTimeout(() => currentMonthRef.current?.focus(), 100);
    }
  }, [isYearView]);

  return (
    <div className="relative">
      <table className={className}>{children}</table>

      {isYearView && (
        <div className="absolute inset-0 z-20 bg-background">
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
                  className="px-2"
                >
                  <CollapsibleYear
                    title={year.getFullYear().toString()}
                    open={isCurrentYear}
                  >
                    <div className="grid grid-cols-3 gap-2">
                      {months.map((m) => {
                        const isDisabled =
                          isBefore(m, startDate) || isAfter(m, endDate);

                        const isCurrentMonth =
                          isCurrentYear && m.getMonth() === currentMonth;

                        return (
                          <Button
                            key={m.getTime()}
                            ref={isCurrentMonth ? currentMonthRef : undefined}
                            size="sm"
                            variant={isCurrentMonth ? "default" : "outline"}
                            disabled={isDisabled}
                            onClick={() => onMonthSelect(m)}
                          >
                            {m.toLocaleString("default", {
                              month: "short",
                            })}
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
      variant="ghost"
      size="sm"
      className="flex gap-2"
      onClick={() => setIsYearView((p) => !p)}
    >
      {children}
      <ChevronDownIcon
        size={16}
        className={cn("transition-transform", isYearView && "rotate-180")}
      />
    </Button>
  );
}

function CollapsibleYear({ title, children, open }) {
  return (
    <Collapsible defaultOpen={open}>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="w-full justify-start">
          <ChevronDownIcon size={14} className="mr-2" />
          {title}
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="px-2 pb-2">{children}</CollapsibleContent>
    </Collapsible>
  );
}
