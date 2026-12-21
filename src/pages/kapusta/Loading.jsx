import { useEffect, useRef } from "react"

import Page from "../../components/Page"

import { t } from "./texts"

import * as styles from "./Loading.module.scss"

// Экран загрузки: стикер по центру белого экрана. Показывается дважды подряд — пока грузится код
// экрана (роутер) и пока ждём первый ответ таблицы. Плеер один на всё приложение и переезжает
// между ними вместе со своим узлом, поэтому анимация не начинается заново.
const host = document.createElement("div")
host.style.cssText = "width:100%;height:100%"
let player = null
let visible = false

Promise.all([
    import("lottie-web/build/player/lottie_light.min.js"),
    import("./icons/loading.json"),
])
    .then(([lottie, data]) => {
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
        player = lottie.default.loadAnimation({
            container: host,
            renderer: "svg",
            loop: !reduced,
            autoplay: visible && !reduced,
            animationData: data.default,
        })
        host.animate([{ opacity: 0 }, { opacity: 1 }], 200)
        player.canPlay = !reduced
    })
    .catch(() => {
        // стикер не загрузился — остаётся белый экран
    })

export default function Loading() {
    const ref = useRef(null)

    useEffect(() => {
        ref.current.append(host)
        visible = true
        if (player?.canPlay) player.play()
        return () => {
            visible = false
            player?.pause()
        }
    }, [])

    return (
        <Page mode="primary">
            <div
                className={styles.root}
                role="status"
                aria-label={t("loadingText")}
            >
                <div ref={ref} className={styles.sticker} aria-hidden />
            </div>
        </Page>
    )
}
