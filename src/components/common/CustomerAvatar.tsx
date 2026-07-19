import { getInitials } from "@/lib/customer-display";
import { cn } from "@/lib/utils";

type CustomerAvatarProps = {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASSES = {
  sm: "size-8 label-sm",
  md: "size-12 label-md",
  lg: "size-20 headline-sm",
};

export function CustomerAvatar({ name, size = "md", className }: CustomerAvatarProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container",
        SIZE_CLASSES[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
