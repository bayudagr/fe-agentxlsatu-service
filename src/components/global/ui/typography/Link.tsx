import { cn } from "lib/shadcn/lib/utils"
import type { LinkProps } from "./types"

export const Link = ({ className, children, ...props }: LinkProps) => {
    return (
        <a
            className={cn(
                "font-medium text-primary underline-offset-4 hover:underline",
                className,
            )}
            {...props}
        >
            {children}
        </a>
    )
}
