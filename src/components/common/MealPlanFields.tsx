"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type MealPlanFieldsProps = {
  name: string;
  onNameChange: (value: string) => void;
  time: string;
  onTimeChange: (value: string) => void;
  note: string;
  onNoteChange: (value: string) => void;
  menuItems: string[];
  onMenuItemsChange: (items: string[]) => void;
};

export function MealPlanFields({
  name,
  onNameChange,
  time,
  onTimeChange,
  note,
  onNoteChange,
  menuItems,
  onMenuItemsChange,
}: MealPlanFieldsProps) {
  const [newItem, setNewItem] = useState("");

  function addItem() {
    const trimmed = newItem.trim();
    if (!trimmed) return;
    onMenuItemsChange([...menuItems, trimmed]);
    setNewItem("");
  }

  function removeItem(index: number) {
    onMenuItemsChange(menuItems.filter((_, itemIndex) => itemIndex !== index));
  }

  function handleNewItemKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      addItem();
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-name">Plan Name</Label>
        <Input
          id="plan-name"
          placeholder="e.g. Lunch"
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-time">Delivery Time</Label>
        <Input
          id="plan-time"
          type="time"
          value={time}
          onChange={(event) => onTimeChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-note">Note (optional)</Label>
        <Textarea
          id="plan-note"
          placeholder="Any details about this plan"
          rows={2}
          value={note}
          onChange={(event) => onNoteChange(event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>Menu Items</Label>

        {menuItems.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {menuItems.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="label-sm flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-on-surface-variant"
              >
                {item}
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  aria-label={`Remove ${item}`}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2">
          <Input
            placeholder="e.g. Sabji 2"
            value={newItem}
            onChange={(event) => setNewItem(event.target.value)}
            onKeyDown={handleNewItemKeyDown}
          />
          <Button type="button" variant="outline" onClick={addItem}>
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
