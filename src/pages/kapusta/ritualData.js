// Ритуал выплаты (IA §5.5, КОНЦЕПЦИЯ §4.3, §9).

import { fmt } from "./money"
import { t } from "./texts"

// Куда девать прибавку: сначала подушка, потом первая цель. Возвращает [{ fundId, amount }].
export function splitExtra(extra, funds) {
    const out = []
    let rest = extra
    const cushion = funds.find((f) => f.kind === "cushion")
    if (cushion && rest > 0) {
        const room = Math.max(0, cushion.target - cushion.balance - cushion.contribution)
        const take = Math.min(room, rest)
        if (take > 0) out.push({ fundId: cushion.id, amount: take })
        rest -= take
    }
    const goal = funds.find((f) => f.kind === "goal")
    if (rest > 0 && goal) out.push({ fundId: goal.id, amount: rest })
    return out
}

// Остаток выплаты → два счёта. Сколько нужно в Отложенное, задаёт план: выплата − жизнь − взносы.
// Пришло меньше — сначала наполняем Отложенное (платежи), урезаются Накопления.
// Суммой платежей половины не ограничиваем: 15-го сюда же докладываем недостающее на них.
export function splitReserve({ income, expected, life, contributions, extra }) {
    const reserve = Math.max(0, income - life)
    const planned = Math.max(0, expected - life - contributions)
    const toSavings = Math.min(Math.max(0, reserve - planned), contributions + extra)
    return { reserve, toSavings, toReserve: reserve - toSavings }
}

// Текст для чата с Claude (А9, шаг 5).
export function claudeSummary({ income, life, reserve, savings, budgets, prev, leftover }) {
    const lines = [
        t("summaryIncome", { income: fmt(income), life: fmt(life), reserve: fmt(reserve), savings: fmt(savings) }),
        t("summaryHalf", { from: prev.from, to: prev.to }),
        ...budgets.map((b) => t("summaryBudget", { name: b.name, spent: fmt(prev.spent[b.id]), plan: fmt(b.plan) })),
        t("summaryLeft", { amount: fmt(leftover) }),
        t("summaryAsk"),
    ]
    return lines.join("\n")
}
