import { createBrowserRouter, RouterProvider } from "react-router-dom"
import appRoutes from "./components/global/route"

const router = createBrowserRouter(appRoutes)

const Routing = () => {
    return <RouterProvider router={router} />
}

export default Routing
