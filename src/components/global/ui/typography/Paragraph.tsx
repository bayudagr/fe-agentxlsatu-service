import { cn } from "lib/shadcn/lib/utils"
import type { ParagraphProps } from "./types"

export const Paragraph = ({
    type = "default",
    className,
    children,
    ...props
}: ParagraphProps) => {
    return (
        <p
            className={cn(
                "leading-7",
                type === "secondary" && "text-muted-foreground",
                className,
            )}
            {...props}
        >
            {children}
        </p>
    )
}
