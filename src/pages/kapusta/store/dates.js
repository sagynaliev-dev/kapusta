// Даты как строки YYYY-MM-DD в локальном времени.
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]
const p2 = (n) => String(n).padStart(2, "0")

export const toISO = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
export const parseISO = (iso) => {
    const [y, m, d] = iso.split("-").map(Number)
    return new Date(y, m - 1, d, 12)
}
export const todayISO = () => toISO(new Date())
export const label = (iso) => {
    const d = parseISO(iso)
    return `${d.getDate()}\u00a0${MONTHS[d.getMonth()]}`
}
export const diffDays = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000)
export const dim = (y, m) => new Date(y, m + 1, 0).getDate()

// Следующая выплата: после 15-го — 1-е следующего месяца, иначе 15-е этого.
export function nextPayday(iso) {
    const d = parseISO(iso)
    if (d.getDate() < 15) return toISO(new Date(d.getFullYear(), d.getMonth(), 15, 12))
    return toISO(new Date(d.getFullYear(), d.getMonth() + 1, 1, 12))
}

export const dayLabel = (iso, today = todayISO()) => {
    const diff = diffDays(iso, today)
    if (diff === 0) return "today"
    if (diff === 1) return "yesterday"
    return label(iso)
}

export const uid = (p = "") => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
