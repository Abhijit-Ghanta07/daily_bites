"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"

type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays
      className={cn("p-0", className)}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col gap-4",
        month: "flex flex-col gap-3",
        nav: "absolute inset-x-0 top-0 flex w-full items-center justify-between",
        button_previous: cn(
          "flex size-7 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-accent hover:text-on-surface disabled:pointer-events-none disabled:opacity-30"
        ),
        button_next: cn(
          "flex size-7 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-accent hover:text-on-surface disabled:pointer-events-none disabled:opacity-30"
        ),
        month_caption: "flex h-7 w-full items-center justify-center",
        caption_label: "label-md text-on-surface",
        month_grid: "mt-2 w-full border-collapse",
        weekdays: "flex",
        weekday: "label-sm w-9 flex-1 text-center font-normal text-on-surface-variant",
        weeks: "flex flex-col gap-1 mt-1",
        week: "flex w-full",
        day: "flex-1 p-0 text-center",
        day_button: cn(
          "mx-auto flex size-9 items-center justify-center rounded-md body-sm text-on-surface transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
        ),
        selected: "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary",
        today: "[&>button]:font-semibold [&>button]:text-primary",
        outside: "[&>button]:text-on-surface-variant [&>button]:opacity-50",
        disabled: "[&>button]:pointer-events-none [&>button]:opacity-30",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: chevronClassName, ...chevronProps }) =>
          orientation === "left" ? (
            <ChevronLeft className={cn("size-4", chevronClassName)} {...chevronProps} />
          ) : (
            <ChevronRight className={cn("size-4", chevronClassName)} {...chevronProps} />
          ),
      }}
      {...props}
    />
  )
}

export { Calendar }
