import { createBrowserHistory } from "history"
import { AppProvider } from "./context/global/AppContext"
import { LangProvider } from "./context/global/LangContext"
import Routing from "./Routing"

const history = createBrowserHistory()

const Application = () => {
    history.listen((update) => {
        if (window.ga) window.ga("send", "pageview", update.location.pathname)
    })

    return (
        <AppProvider>
            <LangProvider>
                <Routing />
            </LangProvider>
        </AppProvider>
    )
}

export default Application
