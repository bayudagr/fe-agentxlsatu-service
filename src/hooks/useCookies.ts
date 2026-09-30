type Cookies = {
    _c_data_?: Record<string, unknown>
    _c_lang_?: Record<string, unknown>
}

const useCookies = () => {
    const getCookies = (id: "_c_data_" | "_c_lang_"): Cookies => {
        const cookies = JSON.parse(localStorage.getItem("_c_data_") || "{}")
        const lang = JSON.parse(localStorage.getItem("_c_lang_") || "{}")
        const objCookies: Cookies = {
            _c_data_: cookies,
            _c_lang_: lang,
        }

        return objCookies[id] ?? {}
    }

    const createCookies = (
        data: string | Record<string, unknown>,
        { prefix = "_c_data_", suffix = "", stringify = false },
    ) => {
        const cookies: string =
            localStorage.getItem(`${prefix}${suffix}`) || "{}"
        let newData: string = ""

        if (typeof data === "string") {
            newData = data
        }

        if (stringify) {
            if (typeof data !== "object") return

            const objectCookies: Record<string, unknown> = JSON.parse(cookies)
            newData = JSON.stringify({
                ...objectCookies,
                ...data,
            })
        }

        localStorage.setItem(`${prefix}${suffix}`, newData)
    }

    const deleteAllCookies = () => {
        localStorage.removeItem("_c_data_")
        localStorage.removeItem("_c_data_jwt")
    }

    const deleteCookie = (name: string) => {
        localStorage.removeItem(name)
    }

    return {
        getCookies,
        createCookies,
        deleteAllCookies,
        deleteCookie,
    }
}

export default useCookies
