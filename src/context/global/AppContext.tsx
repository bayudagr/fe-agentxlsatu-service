import type { ReactNode } from "react"
import { createContext, useState, useCallback, useMemo } from "react"
import PropTypes from "prop-types"

const AppContext = createContext({})
const { Provider } = AppContext

interface ValueProps {
    children: ReactNode
    initialState?: string | Record<string, unknown>
}

export const Consumer = AppContext.Consumer

export const AppProvider = ({ children, initialState = {} }: ValueProps) => {
    const [state, setActualState] = useState(initialState)

    const setState = useCallback(
        (newState: string | Record<string, unknown>, preUpdate: () => void) => {
            if (typeof newState !== "object") {
                if (preUpdate && typeof preUpdate === "function") {
                    preUpdate()
                }
                setActualState(newState)
                return
            }
            setActualState((prevState) => {
                if (preUpdate && typeof preUpdate === "function") {
                    preUpdate()
                }
                return typeof prevState === "object"
                    ? { ...prevState, ...newState }
                    : newState
            })
        },
        [],
    )

    const appContextValue = useMemo(
        () => ({
            globalState: state,
            setState,
        }),
        [state, setState],
    )

    return <Provider value={appContextValue}>{children}</Provider>
}

AppProvider.propTypes = {
    children: PropTypes.node.isRequired,
    initialState: PropTypes.object,
}

AppProvider.defaultProps = {
    initialState: {},
}

export default AppContext
