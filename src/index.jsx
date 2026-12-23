import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { GlassScene, preloadGlassEngine } from "@moerat/liquid-glass/react"
import "./index.css"
import App from "./App"
import AppearanceProvider from "./hooks/AppearanceProvider"
import DeviceProvider from "./hooks/DeviceProvider"
import MotionProvider from "./components/MotionProvider"
import { SnackbarProvider } from "./components/Snackbar"
import { ensureFreshVersion } from "./lib/freshVersion"

ensureFreshVersion()
preloadGlassEngine()

const root = createRoot(document.getElementById("root"))
root.render(
    <StrictMode>
        <MotionProvider>
            <DeviceProvider>
                <AppearanceProvider>
                    {/* Одна сцена на всё приложение; захват от body — модалки и тосты живут в порталах. */}
                    <GlassScene captureRoot={document.body} appearance="light">
                        <SnackbarProvider>
                            <App />
                        </SnackbarProvider>
                    </GlassScene>
                </AppearanceProvider>
            </DeviceProvider>
        </MotionProvider>
    </StrictMode>
)
