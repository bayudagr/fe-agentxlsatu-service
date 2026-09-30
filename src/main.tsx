import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "assets/style/css/index.css"
import App from "./App.tsx"

const mount = (el: HTMLElement): void => {
    const root = createRoot(el)
    root.render(
        <StrictMode>
            <App />
        </StrictMode>,
    )
}

const appRoot = document.getElementById("root")

if (appRoot) {
    mount(appRoot)
}

export { mount }
