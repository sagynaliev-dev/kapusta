// Настройки (IA §5.6): то, что лежит в листе «Профиль».
// Платежи в сомах храним в сомах, тенге — прогноз по курсу.
import { BUDGETS, SOM_RATE } from "./data"
import { initialFunds } from "./fundsData"

// Настройки по умолчанию для демо-режима. С API настройки приходят из листа «Профиль».
export const emptySettings = () => ({ income: [], budgets: [], payments: [], funds: [], rate: 1 })

export const initialSettings = () => ({
    income: [
        { id: "p1", day: 1, amount: 500000 },
        { id: "p15", day: 15, amount: 500000 },
    ],
    budgets: BUDGETS.map(({ plan, ...b }) => ({ ...b, amount: plan })),
    payments: [
        { id: "pay1", title: "Гараж", day: 15, amount: 150000, currency: "₸", icon: "rent" },
        { id: "pay2", title: "Платёж в сомах", day: 1, amount: 5000, currency: "сом", icon: "card" },
        { id: "pay3", title: "Электричество", day: 15, amount: 20000, currency: "₸", icon: "utilities" },
        { id: "pay4", title: "Подписки", day: 15, amount: 10000, currency: "₸", icon: "subscription" },
    ],
    // Взнос в месяц = два взноса с выплат.
    funds: initialFunds().map((f) => ({ id: f.id, name: f.name, amount: f.contribution * 2 })),
    rate: SOM_RATE,
})

const sum = (list) => list.reduce((s, x) => s + x.amount, 0)
export const paymentTenge = (p, rate) => Math.round(p.currency === "сом" ? p.amount * rate : p.amount)

// Месяц сходится, если доход = платежи + взносы + жизнь × 2. Разница до 1 000 ₸ —
// округления (сомы по курсу), её не показываем.
export function monthCheck(s) {
    const income = sum(s.income)
    const life = sum(s.budgets)
    const payments = s.payments.reduce((acc, p) => acc + paymentTenge(p, s.rate), 0)
    const funds = sum(s.funds)
    const diff = income - payments - funds - life * 2
    const state = Math.abs(diff) < 1000 ? "ok" : diff < 0 ? "short" : "extra"
    return { income, life, payments, funds, diff, state }
}
