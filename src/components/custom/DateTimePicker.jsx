import React, { useEffect, useRef, useState } from "react";
import {
  eachMonthOfInterval,
  eachYearOfInterval,
  endOfYear,
  startOfYear,
  format,
  isAfter,
  isBefore,
} from "date-fns";
import { ChevronDownIcon, Calendar as CalendarIcon } from "lucide-react";

import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { ScrollArea} from "../ui/scroll-area";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { cn } from "@/lib/utils";

/**
 * DateTimePicker
 *
 * Props:
 * value?: Date
 * onChange?: (date: Date) => void
 * minDate?: Date
 * maxDate?: Date
 * placeholder?: string
 * disabled?: boolean
 * className?: string
 */
export default function DateTimePicker({
  value,
  onChange,
  minDate = new Date(1980, 0, 1),
  maxDate = new Date(new Date().getFullYear() + 30, 11, 31),
  placeholder = "Select date & time",
  disabled = false,
  className,
}) {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(value);
  const [month, setMonth] = useState(value ?? new Date());
  const [isYearView, setIsYearView] = useState(false);

  useEffect(() => {
    setDate(value);
  }, [value]);

  const years = eachYearOfInterval({
    start: startOfYear(minDate),
    end: endOfYear(maxDate),
  });

  /* ─────────────────────────────
     Date select
  ───────────────────────────── */
  const handleDateSelect = (selected) => {
    if (!selected) return;

    const newDate = date ? new Date(date) : new Date();
    newDate.setFullYear(
      selected.getFullYear(),
      selected.getMonth(),
      selected.getDate(),
    );

    setDate(newDate);
    onChange?.(newDate);
  };

  /* ─────────────────────────────
     Time select
  ───────────────────────────── */
  const handleTimeChange = (type, value) => {
    if (!date) return;

    const newDate = new Date(date);

    if (type === "hour") {
      const hour = Number(value);
      const isPM = newDate.getHours() >= 12;
      newDate.setHours(isPM ? (hour % 12) + 12 : hour % 12);
    }

    if (type === "minute") {
      newDate.setMinutes(Number(value));
    }

    if (type === "ampm") {
      const h = newDate.getHours();
      if (value === "AM" && h >= 12) newDate.setHours(h - 12);
      if (value === "PM" && h < 12) newDate.setHours(h + 12);
    }

    setDate(newDate);
    onChange?.(newDate);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          className={cn(
            "w-full cursor-pointer rounded-lg border px-3 py-2 text-sm flex items-center justify-between gap-2",
            !date && "text-muted-foreground",
            disabled && "opacity-50 pointer-events-none",
            className,
          )}
        >
          {date ? format(date, "dd-MM-yyyy hh:mm a") : placeholder}
          <CalendarIcon className="h-4 w-4 opacity-60" />
        </div>
      </PopoverTrigger>

      <PopoverContent className="p-0 w-fit" align="start">
        <div className="flex divide-x">
          {/* ───────── Calendar ───────── */}
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleDateSelect}
            month={month}
            onMonthChange={setMonth}
            startMonth={minDate}
            endMonth={maxDate}
            className="p-2"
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
                  years={years}
                  startDate={minDate}
                  endDate={maxDate}
                  currentYear={(month instanceof Date
                    ? month
                    : new Date()
                  ).getFullYear()}
                  currentMonth={(month instanceof Date
                    ? month
                    : new Date()
                  ).getMonth()}
                  onMonthSelect={(m) => {
                    setMonth(m);
                    setIsYearView(false);
                  }}
                />
              ),
            }}
          />

          {/* ───────── Time Picker ───────── */}
          <div className="flex h-[300px]">
            {/* Hours */}
            <ScrollArea className="w-12 border-r">
              <div className="flex flex-col p-2 gap-1">
                {Array.from({ length: 12 }, (_, i) => i + 1)
                  .reverse()
                  .map((h) => (
                    <Button
                      key={h}
                      size="icon"
                      variant={
                        date && date?.getHours() % 12 === h % 12
                          ? "default"
                          : "ghost"
                      }
                      onClick={() => handleTimeChange("hour", h)}
                    >
                      {h}
                    </Button>
                  ))}
              </div>
            </ScrollArea>

            {/* Minutes */}
            <ScrollArea className="w-12 border-r">
              <div className="flex flex-col p-2 gap-1">
                {Array.from({ length: 60 }, (_, i) => i * 1).map((m) => (
                  <Button
                    key={m}
                    size="icon"
                    variant={
                      date && date.getMinutes() === m ? "default" : "ghost"
                    }
                    onClick={() => handleTimeChange("minute", m)}
                  >
                    {m.toString().padStart(2, "0")}
                  </Button>
                ))}
              </div>
            </ScrollArea>

            {/* AM / PM */}
            <ScrollArea className="w-18">
              <div className="flex flex-col p-2 gap-1">
                {["AM", "PM"].map((ap) => (
                  <Button
                    key={ap}
                    size="icon"
                    variant={
                      date &&
                      ((ap === "AM" && date?.getHours() < 12) ||
                        (ap === "PM" && date?.getHours() >= 12))
                        ? "default"
                        : "ghost"
                    }
                    onClick={() => handleTimeChange("ampm", ap)}
                  >
                    {ap}
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/* ─────────────────────────────
   Helpers
───────────────────────────── */

function CaptionLabel({ children, isYearView, setIsYearView }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="flex gap-2"
      onClick={() => setIsYearView((p) => !p)}
    >
      {children}
      <ChevronDownIcon size={16} />
    </Button>
  );
}

function MonthGrid({
  className,
  children,
  isYearView,
  setIsYearView,
  years,
  startDate,
  endDate,
  currentYear,
  currentMonth,
  onMonthSelect,
}) {
  const currentYearRef = useRef(null);

  return (
    <div className="relative">
      <table className={className}>{children}</table>

      {isYearView && (
        <div className="absolute inset-0 bg-background z-20 p-2 overflow-hidden">
          <ScrollArea className="h-full">
            {years.map((year) => {
              const months = eachMonthOfInterval({
                start: startOfYear(year),
                end: endOfYear(year),
              });

              return (
                <div
                  key={year.getFullYear()}
                  ref={
                    year.getFullYear() === currentYear
                      ? currentYearRef
                      : undefined
                  }
                >
                  <div className="text-sm font-medium mb-1">
                    {year.getFullYear()}
                  </div>
                  <div className="grid grid-cols-3 gap-1 mb-3">
                    {months.map((m) => {
                      const disabled =
                        isBefore(m, startDate) || isAfter(m, endDate);

                      return (
                        <Button
                          key={m.getTime()}
                          size="sm"
                          variant={
                            m.getMonth() === currentMonth &&
                            year.getFullYear() === currentYear
                              ? "default"
                              : "outline"
                          }
                          disabled={disabled}
                          onClick={() => onMonthSelect(m)}
                        >
                          {format(m, "MMM")}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
