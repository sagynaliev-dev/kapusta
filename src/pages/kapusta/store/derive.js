// Из единого состояния считаем то, что рисуют экраны.
import { FREE_ID, budgetView } from "../data"
import { paymentTenge } from "../settingsData"
import { t } from "../texts"
import { label, halfOf, diffDays, todayISO, dayLabel, parseISO, toISO, dim } from "./dates"

const live = (state) => state.transactions.filter((x) => !x.deleted)

// Записи текущей половины. Ритуал закрывает всё, что записано до него, даже если дата уже новая:
// эти траты учтены в остатке прошлой половины, второй раз не считаем.
const inHalf = (state) => {
    const closed = new Set(state.closed)
    return (x) => x.date >= state.halfStart && !closed.has(x.id)
}

// Что закроет Ритуал, начатый сейчас: записи и покрытия с датой новой половины.
export const closedBy = (state, start) => [...live(state), ...state.covers].filter((x) => x.date >= start).map((x) => x.id)

export function periodOf(halfStart, paydays, today = todayISO()) {
    const end = halfOf(halfStart, paydays).next
    return {
        start: label(halfStart),
        payday: label(end),
        daysLeft: Math.max(1, diffDays(today, end)),
        halfDays: Math.max(1, diffDays(halfStart, end)),
        endISO: end,
    }
}

// Фонды: баланс = взносы − траты из фонда, взнос с выплаты = половина месячного из настроек.
export function deriveFunds(state) {
    const txs = live(state).filter((x) => x.fundId)
    const month = Object.fromEntries(state.settings.funds.map((f) => [f.id, f.amount]))
    return state.funds.map((f) => {
        const moves = state.fundMoves.filter((m) => m.fundId === f.id && m.type !== "spend")
        const spends = txs.filter((x) => x.fundId === f.id)
        const history = [
            ...moves.map((m) => ({ date: m.date, title: t("historyContribution"), amount: m.amountKzt })),
            ...spends.map((x) => ({ date: x.date, title: x.note || t("historySpend"), amount: -(x.amountKzt - (x.covered ?? 0)) })),
        ]
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((h) => ({ ...h, date: label(h.date) }))
        const events = state.events
            .filter((e) => e.fundId === f.id && !e.done)
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((e) => ({ title: e.title, date: label(e.date), amount: e.budgetKzt }))
        return {
            ...f,
            contribution: month[f.id] != null ? Math.round(month[f.id] / 2) : f.contribution,
            // база — баланс из листа/демо; сверху только то, что ещё не ушло на сервер
            balance:
                f.balance +
                moves.filter((m) => m.local).reduce((s, m) => s + m.amountKzt, 0) -
                spends.filter((x) => x.pending).reduce((s, x) => s + x.amountKzt - (x.covered ?? 0), 0),
            events,
            history,
        }
    })
}

// Бюджеты по настройкам; «Свободно» есть всегда.
const planList = (settings) => {
    const list = settings.budgets.map(budgetView)
    if (!list.some((b) => b.id === FREE_ID)) list.push(budgetView({ id: FREE_ID, name: "Свободно", amount: 0 }))
    return list
}

// Бюджеты текущей половины с остатками.
export function deriveBudgets(state) {
    const { settings, bootstrap } = state
    const current = inHalf(state)
    const all = planList(settings)
    const plans = bootstrap ? [{ ...all.find((b) => b.id === FREE_ID), plan: state.cardBalanceStart }] : all
    const budgets = plans.map((b) => ({ ...b, left: b.plan }))
    const by = Object.fromEntries(budgets.map((b) => [b.id, b]))
    const free = by[FREE_ID]
    for (const x of live(state)) {
        if (!current(x)) continue
        // доход — запись с минусовой суммой: пополняет «Свободно» вместе с лимитом
        if (x.amountKzt < 0) {
            free.plan -= x.amountKzt
            free.left -= x.amountKzt
            continue
        }
        const covered = x.covered ?? 0
        if (x.fundId) {
            free.left -= covered
        } else {
            const b = by[x.budgetId] ?? free
            b.left -= x.amountKzt - covered
            free.left -= covered
        }
    }
    for (const c of state.covers) {
        // у старых записей fromId нет: тогда брали только из «Свободно»
        const from = by[c.fromId ?? FREE_ID]
        if (!current(c) || !by[c.budgetId] || !from) continue
        by[c.budgetId].left += c.amount
        from.left -= c.amount
    }
    return budgets
}

// Траты половины для Истории, новые сверху.
export function deriveSpends(state, budgets) {
    const today = todayISO()
    return live(state)
        .filter(inHalf(state))
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt?.localeCompare(a.createdAt ?? "") || 0)
        .map((x) => ({
            id: x.id,
            source: x.fundId ? { type: "fund", id: x.fundId } : { type: "budget", id: budgets.some((b) => b.id === x.budgetId) ? x.budgetId : FREE_ID },
            amount: x.amountKzt,
            covered: x.covered ?? 0,
            note: x.note ?? "",
            day: dayLabel(x.date, today),
        }))
}

// Бюджеты по плану настроек (для Ритуала: что получим на новую половину).
export function planBudgets(settings) {
    return planList(settings).map((b) => ({ ...b, left: b.plan }))
}

// Лента «Впереди» по половинам: текущая и три следующих.
export function deriveFeed(state, funds, today = todayISO()) {
    const { settings, halfStart } = state
    const paidIds = new Set(state.payments.map((p) => p.id))
    const halves = []
    let start = halfStart
    for (let i = 0; i < 4; i++) {
        const { due, date, next: end } = halfOf(start, state.paydays)
        const s = parseISO(due)
        const first = s.getDate() < 15
        const items = []
        if (i > 0) {
            const inc = settings.income.find((x) => x.day === (first ? 1 : 15))
            if (inc) items.push({ id: `inc:${start}`, type: "income", title: "Зарплата", date: label(start), iso: start, amount: inc.amount, payday: true })
        }
        for (const p of settings.payments) {
            if (first ? p.day > 15 : p.day <= 15) continue
            const iso = toISO(new Date(s.getFullYear(), s.getMonth(), Math.min(p.day, dim(s.getFullYear(), s.getMonth())), 12))
            // начали половину позже выплаты: платежи до начала уже не наши
            if (i === 0 && halfStart > date && iso < halfStart && !paidIds.has(`${p.id}:${iso}`)) continue
            const id = `${p.id}:${iso}`
            const som = p.currency === "сом"
            items.push({
                id,
                type: "payment",
                paymentId: p.id,
                title: p.title,
                icon: p.icon,
                date: label(iso),
                iso,
                amount: p.amount,
                ...(som ? { currency: "сом" } : {}),
                tenge: paymentTenge(p, settings.rate),
                rate: som ? settings.rate : 1,
                unpaid: i === 0 && iso <= today && !paidIds.has(id),
            })
        }
        for (const e of state.events) {
            if (e.done || e.date >= end || e.date < (i === 0 ? "0000" : start)) continue
            items.push({ id: `ev:${e.id}`, type: "event", title: e.title, date: label(e.date), iso: e.date, amount: e.budgetKzt, fund: e.fundId || undefined })
        }
        items.sort((a, b) => a.iso.localeCompare(b.iso) || (a.type === "income" ? -1 : 0) - (b.type === "income" ? -1 : 0))
        halves.push(i === 0 ? { id: `h${i}`, current: true, to: label(end), items } : { id: `h${i}`, from: label(start), to: label(end), items })
        start = end
    }
    return halves
}

export function derive(state) {
    const today = todayISO()
    const period = periodOf(state.halfStart, state.paydays, today)
    const funds = deriveFunds(state)
    const budgets = deriveBudgets(state)
    const feed = deriveFeed(state, funds, today)
    const spendTotals = {}
    const current = inHalf(state)
    for (const x of live(state)) {
        if (!current(x) || x.fundId || x.amountKzt < 0) continue
        const id = budgets.some((b) => b.id === x.budgetId) ? x.budgetId : FREE_ID
        spendTotals[id] = (spendTotals[id] ?? 0) + x.amountKzt
    }
    const next = feed[1]
    const incomeItem = next.items.find((i) => i.type === "income")
    const settings = state.settings
    return {
        period,
        funds,
        feed,
        data: {
            period,
            budgets,
            spends: deriveSpends(state, budgets),
            ahead: feed[0].items
                .filter((i) => i.type === "payment" && !state.payments.some((p) => p.id === i.id))
                .map((i) => ({ id: i.id, title: i.title, date: i.date, amount: i.tenge, source: t("rowFromReserve", {}, { capitalize: false }) })),
            ritual: today >= period.endISO,
        },
        ritual: {
            start: period.endISO,
            budgets: planBudgets(settings),
            expectedIncome: incomeItem?.amount ?? settings.income[0]?.amount ?? 0,
            nextPayday: next.to,
            nextItems: next.items,
            prev: { from: period.start, to: period.payday, spent: new Proxy(spendTotals, { get: (o, k) => o[k] ?? 0 }) },
            // Остаток на момент Ритуала — тот же, что на Пульсе.
            leftover: Math.max(0, budgets.reduce((s, b) => s + b.left, 0)),
        },
    }
}
