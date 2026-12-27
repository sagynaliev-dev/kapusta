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

// Выплаты по графику — 1-е и 15-е. Реальные даты приходят из листа «Выплаты»: [{ due, date }].
// Даты в листе нет — выходной переносим на понедельник.
function byRule(due) {
    const d = parseISO(due)
    const day = d.getDay()
    if (day === 6) d.setDate(d.getDate() + 2)
    if (day === 0) d.setDate(d.getDate() + 1)
    return toISO(d)
}

// Дальше недели от графика — опечатка в листе: такую дату не берём, иначе половины перепутаются.
const MAX_SHIFT = 7
function paydayDate(due, paydays) {
    const date = paydays.find((p) => p.due === due)?.date
    return date && Math.abs(diffDays(due, date)) <= MAX_SHIFT ? date : byRule(due)
}

// Какой выплатой открыта половина с датой start: { due — по графику, date — реальная, next — реальная дата следующей }.
export function halfOf(start, paydays = []) {
    const d = parseISO(start)
    const list = []
    for (let m = -1; m <= 2; m++)
        for (const day of [1, 15]) {
            const due = toISO(new Date(d.getFullYear(), d.getMonth() + m, day, 12))
            list.push({ due, date: paydayDate(due, paydays) })
        }
    const i = list.findLastIndex((x) => x.date <= start)
    return { ...list[i], next: list[i + 1].date }
}

export const dayLabel = (iso, today = todayISO()) => {
    const diff = diffDays(iso, today)
    if (diff === 0) return "today"
    if (diff === 1) return "yesterday"
    return label(iso)
}

export const uid = (p = "") => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
