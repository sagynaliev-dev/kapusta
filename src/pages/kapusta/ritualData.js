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
