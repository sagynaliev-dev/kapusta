// Перелив между лимитами: чем закрыть минус. Больше, чем есть в лимите, не берём.
export function coverOptions(budgets, id) {
    const need = Math.max(0, -(budgets.find((b) => b.id === id)?.left ?? 0))
    if (!need) return []
    return budgets
        .filter((b) => b.id !== id && b.left > 0)
        .map((from) => {
            const amount = Math.min(need, from.left)
            return {
                from,
                amount,
                rest: from.left - amount,
                enough: from.left >= need,
            }
        })
}

export const moveLimit = (budgets, { fromId, toId, amount }) =>
    budgets.map((b) => {
        if (b.id === toId) return { ...b, left: b.left + amount }
        if (b.id === fromId) return { ...b, left: b.left - amount }
        return b
    })
