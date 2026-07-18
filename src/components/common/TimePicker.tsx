"use client";

import { Check, Clock } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatTimeLabel, TIME_OPTIONS } from "@/lib/time";
import { cn } from "@/lib/utils";

type TimePickerProps = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

// A scrollable, 30-minute-increment time picker matching the app's existing
// dropdown-menu styling (same primitive used by the meal-type/sort filters),
// standing in for the browser's native <input type="time"> control.
export function TimePicker({ id, value, onChange, placeholder = "Select a time" }: TimePickerProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        id={id}
        className="flex h-11 w-full items-center gap-2 rounded-lg border border-input bg-muted px-3.5 text-left text-base outline-none transition-colors focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
      >
        <Clock className="size-4 shrink-0 text-muted-foreground" />
        <span className={cn("flex-1 truncate", !value && "text-muted-foreground")}>
          {value ? formatTimeLabel(value) : placeholder}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="max-h-72">
        <DropdownMenuItem onClick={() => onChange("")}>
          <span className="flex-1 text-muted-foreground">No fixed time</span>
          {!value && <Check className="size-4" />}
        </DropdownMenuItem>
        {TIME_OPTIONS.map((option) => (
          <DropdownMenuItem key={option} onClick={() => onChange(option)}>
            <span className="flex-1">{formatTimeLabel(option)}</span>
            {value === option && <Check className="size-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
