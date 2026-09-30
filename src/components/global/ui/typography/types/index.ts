export type TextType =
    | "default"
    | "secondary"
    | "success"
    | "danger"
    | "warning"

export interface TextProps extends React.HTMLAttributes<HTMLSpanElement> {
    type?: TextType
    strong?: boolean
    italic?: boolean
    underline?: boolean
    disabled?: boolean
    code?: boolean
    delete?: boolean
}

export interface ParagraphProps extends React.HTMLAttributes<HTMLParagraphElement> {
    type?: "default" | "secondary"
}

type LinkType = "button" | "default"

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    type?: LinkType
}
