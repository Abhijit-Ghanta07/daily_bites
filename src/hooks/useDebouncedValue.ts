"use client";

import { useEffect, useState } from "react";

// Search inputs now hit the backend on every change (filtering moved
// server-side), so keystrokes are debounced before they reach a query key —
// otherwise every character would fire its own request.
export function useDebouncedValue<T>(value: T, delayMs = 350): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}
