// Форматирование и расчёты половины. Все суммы в тенге, целые.

const nf = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 })

export const fmt = (value) => nf.format(Math.round(value))
export const fmtT = (value) => `${fmt(value)} ₸`
export const fmtSigned = (value) =>
    value < 0 ? `−${fmt(-value)}` : fmt(value)

export const plural = (n, one, few, many) => {
    const mod10 = n % 10
    const mod100 = n % 100
    if (mod10 === 1 && mod100 !== 11) return one
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
    return many
}

export const days = (n) => `${n} ${plural(n, "день", "дня", "дней")}`

export const totalPlan = (budgets) => budgets.reduce((s, b) => s + b.plan, 0)
export const totalLeft = (budgets) => budgets.reduce((s, b) => s + b.left, 0)

// Пульс: главная цифра, «в день» и сравнение с темпом (IA §5.7).
export function pulseSummary({ budgets, period }) {
    const plan = totalPlan(budgets)
    const left = totalLeft(budgets)
    const perDay = left / period.daysLeft
    const plannedPerDay = plan / period.halfDays
    const tempo = plan * (period.daysLeft / period.halfDays)

    let state = "normal"
    if (left < 0) state = "overspent"
    else if (period.daysLeft === 1) state = "lastDay"
    else if (left < tempo) state = "faster"

    return { plan, left, perDay, plannedPerDay, tempo, state }
}

// Пересчёт введённой суммы в тенге.
export function toTenge(raw, currency, rate) {
    const n = Number(String(raw).replace(",", ".").replace(/\s/g, ""))
    if (!Number.isFinite(n) || n <= 0) return 0
    return Math.round(currency === "som" ? n * rate : n)
}
