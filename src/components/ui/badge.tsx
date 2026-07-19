import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "label-sm inline-flex w-fit shrink-0 items-center gap-1 rounded-full px-2.5 py-1 whitespace-nowrap [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary-container/15 text-primary",
        secondary: "bg-secondary-container text-on-secondary-container",
        muted: "bg-muted text-on-surface-variant",
        success: "bg-success-container text-on-success-container",
        warning: "bg-tertiary-container text-on-tertiary-container",
        destructive: "bg-error-container text-on-error-container",
        outline: "border border-border text-on-surface-variant",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
