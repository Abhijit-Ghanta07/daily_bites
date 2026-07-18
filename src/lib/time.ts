// Shared helpers for the "HH:mm" (24-hour) time-of-day strings meal plans
// store their delivery time as.

// Every 30 minutes across the day, e.g. "00:00", "00:30", ..., "23:30".
export const TIME_OPTIONS: string[] = Array.from({ length: 48 }, (_, index) => {
  const hours = Math.floor(index / 2);
  const minutes = index % 2 === 0 ? "00" : "30";
  return `${String(hours).padStart(2, "0")}:${minutes}`;
});

export function formatTimeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return time;
  const date = new Date(2000, 0, 1, hours, minutes);
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
