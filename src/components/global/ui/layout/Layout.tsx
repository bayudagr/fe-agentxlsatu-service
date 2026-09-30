import type { ReactNode } from "react"
import { Header } from "./Header"
import { Content } from "./Content"

interface LayoutProps {
    children: ReactNode
    className?: string
}

type LayoutComponent = {
    (props: LayoutProps): ReactNode
    Header: typeof Header
    Content: typeof Content
}

export const Layout: LayoutComponent = ({
    children,
    className,
}: LayoutProps) => {
    return (
        <div
            className={`flex min-h-screen min-w-screen flex-col ${className ?? ""}`}
        >
            {children}
        </div>
    )
}

Layout.Header = Header
Layout.Content = Content
