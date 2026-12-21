// Фонды, долги и цели. Здесь только демо-набор (круглые выдуманные суммы) для локальной
// разработки и ?demo=1; при заданном VITE_KAPUSTA_API всё приходит с сервера (getState).

export const CUSHION_ID = "cushion"

const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"]

// Фонд в виде, который рисуют экраны. Поля, которых нет в листе, считаем из
// balance / target / targetDate / contribution (contribution — взнос с одной выплаты, в месяц ×2).
export function normalizeFund(row, today = new Date()) {
    const num = (x) => Number(x) || 0
    const name = String(row.name ?? "")
    const kind = row.kind || "permanent"
    const balance = num(row.balance)
    const target = num(row.target) || undefined
    const monthly = num(row.contribution) * 2
    const out = {
        id: String(row.id),
        kind,
        name,
        icon: row.icon || undefined,
        gen: row.gen ?? `«${name}»`,
        loc: row.loc ?? `в «${name}»`,
        balance,
        contribution: num(row.contribution),
        events: [],
        history: [],
    }
    if (kind === "cushion") out.note = "крайний случай"
    if (target) out.target = target
    if (kind === "goal" && target) {
        const d = row.targetDate ? new Date(`${String(row.targetDate).slice(0, 10)}T12:00:00`) : null
        const valid = d && !Number.isNaN(d.getTime())
        const months = valid
            ? Math.max(1, (d.getFullYear() - today.getFullYear()) * 12 + d.getMonth() - today.getMonth())
            : 0
        out.deadline = valid ? `${MONTHS[d.getMonth()]} ${d.getFullYear()}` : ""
        out.perMonthPlan = monthly
        out.perMonthNeed = months ? Math.max(0, Math.ceil((target - balance) / months)) : monthly
        out.shouldHave = months ? Math.max(0, target - months * monthly) : 0
    }
    return out
}

const DEMO_FUNDS = [
    { id: "gifts", kind: "permanent", name: "Подарки", icon: "cake", balance: 0, contribution: 40000 },
    { id: "trips", kind: "permanent", name: "Поездки", icon: "trip", balance: 0, contribution: 50000 },
    { id: CUSHION_ID, kind: "cushion", name: "Подушка", icon: "cushion", balance: 0, target: 200000, contribution: 50000 },
    { id: "goal1", kind: "goal", name: "Большая цель", balance: 0, target: 1000000, targetDate: "2027-12-31", contribution: 100000 },
]

export const initialFunds = () => DEMO_FUNDS.map((f) => normalizeFund(f))

export const initialDreams = () => [
    { id: "d1", name: "Отпуск", price: null },
    { id: "d2", name: "Новая техника", price: 500000 },
]

export const initialDebts = () => [
    { id: "debt1", name: "Кредит", left: 100000, currency: "₸", payments: 5, payment: 20000 },
]

// Долг из листа «Долги» (id, title, total, left, currency, monthly, endDate).
export function normalizeDebt(row) {
    const cur = String(row.currency ?? "")
    const currency = /kgs|сом/i.test(cur) ? "сом" : /kzt|₸|тенге/i.test(cur) || !cur ? "₸" : cur
    const left = Number(row.left) || 0
    const monthly = Number(row.monthly) || 0
    return {
        id: String(row.id),
        name: String(row.title ?? ""),
        left,
        currency,
        ...(monthly ? { payment: monthly, payments: Math.max(1, Math.ceil(left / monthly)) } : { unknownTerm: true }),
    }
}

export const isSpendable = (f) => f.kind === "permanent" || f.kind === "cushion"

// Цель: успеваю / отстаю / ещё не начата (IA §5.7, Фонды).
export function goalStatus(f) {
    if (f.balance >= f.target) return { state: "done" }
    if (f.startsIn) return { state: "notStarted" }
    if (f.balance >= (f.shouldHave ?? 0)) return { state: "onTrack" }
    return { state: "behind", behind: f.shouldHave - f.balance }
}
