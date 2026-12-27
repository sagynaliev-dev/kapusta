// Автообновление (22.12.2026, без перезагрузки с 27.12.2026): GitHub Pages разрешает кэшировать
// страницу 10 минут, и после выкатки Telegram может открыть старую сборку. При запуске тихо
// обновляем страницу в кэше: новая версия откроется в следующий раз, экран не мигает.
export function ensureFreshVersion() {
    if (!import.meta.env.PROD) return

    fetch(window.location.href.split("#")[0], { cache: "no-cache" }).catch(
        () => {}
    )

    // Старая страница просит файл, которого на сайте уже нет: без перезагрузки экран не откроется.
    // ?v= уводит мимо кэша, хэш адреса (данные Telegram, роут) сохраняем.
    window.addEventListener("vite:preloadError", (event) => {
        const url = new URL(window.location.href)
        // защита от петли: раз в минуту, не чаще
        if (Date.now() - Number(url.searchParams.get("v")) < 60000) return
        event.preventDefault()
        url.searchParams.set("v", String(Date.now()))
        window.location.replace(url.toString())
    })
}
