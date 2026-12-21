// Автообновление (22.12.2026): GitHub Pages разрешает кэшировать страницу 10 минут,
// и Telegram после выкатки может открыть старую сборку. При запуске сверяем имя
// входного бандла в свежем index.html с текущим; если сайт новее — перезагружаемся
// на адрес с ?v=<сборка>, мимо кэша. Хэш адреса (данные Telegram, роут) сохраняем.
const ENTRY = /assets\/index\.[\w-]+\.js/

export function ensureFreshVersion() {
    if (!import.meta.env.PROD) return
    const current = [...document.scripts].map((s) => s.src.match(ENTRY)?.[0]).find(Boolean)
    if (!current) return

    const url = new URL(window.location.href)
    url.hash = ""
    url.searchParams.set("_", String(Date.now()))

    fetch(url, { cache: "no-store" })
        .then((r) => (r.ok ? r.text() : ""))
        .then((html) => {
            const latest = html.match(ENTRY)?.[0]
            if (!latest || latest === current) return
            // защита от петли: на одну сборку перезагружаемся один раз
            const key = "kapusta:reloadedFor"
            if (sessionStorage.getItem(key) === latest) return
            sessionStorage.setItem(key, latest)
            const next = new URL(window.location.href)
            next.searchParams.set("v", latest.split(".")[1] ?? String(Date.now()))
            window.location.replace(next.toString())
        })
        .catch(() => {})
}
