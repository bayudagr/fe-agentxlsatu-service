import { useContext } from "react"
import AppContext from "../context/global/AppContext"

export const useAppContext = () => useContext(AppContext)
