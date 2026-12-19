// Помощники ленты «Впереди» (IA §5.4). Сама лента строится из состояния (store/derive.js).

// Хватит ли фонда на событие: идём по ленте по порядку, в выплату
// добавляем взносы, после события вычитаем сумму. Возвращает { [eventId]: нехватка }.
export function fundShortfalls(feed, funds) {
    const balance = Object.fromEntries(funds.map((f) => [f.id, f.balance]))
    const short = {}
    for (const half of feed) {
        for (const item of half.items) {
            if (item.payday) {
                for (const f of funds) if (!f.startsIn) balance[f.id] += f.contribution
            }
            if (item.type === "event" && item.fund) {
                const have = balance[item.fund] ?? 0
                if (item.amount > have) short[item.id] = item.amount - have
                balance[item.fund] = Math.max(0, have - item.amount)
            }
        }
    }
    return short
}

// Отложенное (КОНЦЕПЦИЯ §4.2): отдельный счёт под обязательные платежи.
export const RESERVE = {
    id: "reserve",
    kind: "reserve",
    balance: 0,
    history: [],
}
