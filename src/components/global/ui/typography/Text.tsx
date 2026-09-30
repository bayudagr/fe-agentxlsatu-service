import { cn } from "lib/shadcn/lib/utils"
import type { TextProps } from "./types"

export const Text = ({
    type = "default",
    strong,
    disabled,
    italic,
    code,
    delete: deleted,
    underline,
    className,
    children,
    ...props
}: TextProps) => {
    return (
        <span
            className={cn(
                type === "default" && "text-foreground",
                type === "secondary" && "text-muted-foreground",
                type === "success" && "text-green-600",
                type === "warning" && "text-yellow-600",
                type === "danger" && "text-destructive",

                strong && "font-semibold",
                disabled && "cursor-not-allowed text-muted-foreground",
                italic && "italic",
                code && "rounded bg-muted px-1 py-0.5 font-mono text-sm",
                deleted && "line-through",
                underline && "underline",

                className,
            )}
            {...props}
        >
            {children}
        </span>
    )
}
