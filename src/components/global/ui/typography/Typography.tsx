import { Paragraph } from "./Paragraph"
import { Text } from "./Text"
import type { ParagraphProps, TextProps } from "./types"

type TypographyProps = TextProps | ParagraphProps

export const Typography = (props: TypographyProps) => {
    return <Text {...props} />
}

Typography.Text = Text
Typography.Paragraph = Paragraph
