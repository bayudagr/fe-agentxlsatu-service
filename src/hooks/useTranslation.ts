import LangContext from "context/global/LangContext"
import { useContext } from "react"

interface TranslationProps {
    textId: string
    defaultText: string
}

const useLang = () => {
    const langContext = useContext(LangContext)

    if (!langContext) {
        throw new Error("useLang must be used within LangProvider")
    }

    return langContext
}

const useTranslation = ({ textId, defaultText }: TranslationProps) => {
    const { dictionary } = useLang()

    return dictionary[textId] ?? defaultText
}

export default useTranslation
