// Base Route
const baseRoute = [
    {
        path: "/",
        lazy: async () => {
            const module = await import("pages/landing-page")

            return {
                Component: module.default,
            }
        },
    },
]

const appRoutes = [...baseRoute]

export default appRoutes
