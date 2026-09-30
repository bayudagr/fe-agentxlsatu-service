import React, { useState, type ReactNode } from "react"
import useCookies from "../../hooks/useCookies"

interface ValueProps {
    children: ReactNode
}

type LangContextType = {
    userLanguage: string
    setUserLanguage: React.Dispatch<React.SetStateAction<string>>
    dictionary: Record<string, unknown>
    setDictionary: React.Dispatch<React.SetStateAction<Record<string, unknown>>>
}

const LangContext = React.createContext<LangContextType | undefined>(undefined)

export const LangProvider = ({ children }: ValueProps) => {
    const { getCookies } = useCookies()
    const [userLanguage, setUserLanguage] = useState("en")
    const [dictionary, setDictionary] = useState(getCookies("_c_lang_"))

    const provider = {
        userLanguage,
        setUserLanguage,
        dictionary,
        setDictionary,
    }
    return (
        <LangContext.Provider value={provider}>{children}</LangContext.Provider>
    )
}

export default LangContext
