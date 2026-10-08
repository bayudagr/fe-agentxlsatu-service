import type { ReactNode } from "react";

interface ContentProps {
    children: ReactNode;
    className?: string;
}

export function Content({ children, className }: ContentProps) {
    return (
        <main className={`flex-1 overflow-auto ${className ? className : ""}`}>
            {children}
        </main>
    );
}
