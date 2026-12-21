import PropTypes from "prop-types"
import { createContext, useEffect, useMemo } from "react"
import WebApp from "../../lib/twa"
import { LIGHT } from "../../lib/lightTheme"

export const AppearanceContext = createContext({
    colorScheme: "light",
})

// Капуста всегда светлая: тему Telegram и системы игнорируем.
// data-color-scheme="light" на body перекрывает --tg-theme-*, которые
// Telegram пишет inline на <html>.
const forceLight = () => {
    document.body.setAttribute("data-color-scheme", "light")
    document.documentElement.style.colorScheme = "light"
    if (WebApp.initData) {
        WebApp.setBottomBarColor?.(LIGHT.bottomBar)
    }
}

const AppearanceProvider = ({ children }) => {
    useEffect(() => {
        forceLight()
        // Telegram при смене темы переписывает свои переменные — подтверждаем светлую.
        WebApp.onEvent("themeChanged", forceLight)
        return () => WebApp.offEvent("themeChanged", forceLight)
    }, [])

    const value = useMemo(() => ({ colorScheme: "light" }), [])

    return (
        <AppearanceContext.Provider value={value}>
            {children}
        </AppearanceContext.Provider>
    )
}

AppearanceProvider.propTypes = {
    children: PropTypes.node,
}

export default AppearanceProvider
