"use client";

import { useRef, type ChangeEvent } from "react";
import { Camera } from "lucide-react";

type CustomerAvatarPickerProps = {
  value: string | null;
  onChange: (value: string | null) => void;
};

export function CustomerAvatarPicker({
  value,
  onChange,
}: CustomerAvatarPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    onChange(URL.createObjectURL(file));
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex size-24 items-center justify-center overflow-hidden rounded-full border border-dashed border-border bg-muted text-muted-foreground"
      >
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview, not an optimizable remote asset
          <img
            src={value}
            alt="Customer"
            className="size-full object-cover"
          />
        ) : (
          <Camera className="size-6" />
        )}
      </button>
      <span className="label-sm text-on-surface-variant">
        {value ? "Change Photo" : "Add Photo"}
      </span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
