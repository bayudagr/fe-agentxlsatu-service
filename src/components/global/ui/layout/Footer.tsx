import type { ReactNode } from "react";

interface FooterProps {
    children: ReactNode;
    className?: string;
}

export function Footer({ children, className }: FooterProps) {
    return (
        <footer className={`${className ? className : ""}`}>{children}</footer>
    );
}
