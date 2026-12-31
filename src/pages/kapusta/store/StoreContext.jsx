import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react"
import PropTypes from "prop-types"

import { initialState } from "./initial"
import { normalizeFund, normalizeDebt } from "../fundsData"
import { emptySettings } from "../settingsData"
import { closedBy, derive } from "./derive"
import { apiEnabled, enqueue, dequeue, flush, getQueue, getState, pinExpired, setPinListener } from "./api"
import { todayISO, uid } from "./dates"
import { exportJson, exportCsv } from "./exportData"

const KEY = "kapusta:state:v2"
const OLD_KEYS = ["kapusta:state:v1"]

const load = () => {
    try {
        // старые версии хранили мок-данные: не подмешиваем их
        OLD_KEYS.forEach((k) => localStorage.removeItem(k))
        const saved = JSON.parse(localStorage.getItem(KEY))
        if (saved?.v === 2) return { ...initialState(), ...saved }
    } catch {
        // повреждённые данные — стартуем с начального состояния
    }
    return initialState()
}

const num = (x) => Number(x) || 0
const isTrue = (x) => x === true || String(x).toLowerCase() === "true"

// Слияние с ответом сервера: сервер главный, неотправленное из очереди сверху.
function merge(state, server) {
    const queue = getQueue()
    const pend = (action) => queue.filter((x) => x.action === action).map((x) => x.payload)
    const pendingDel = new Set(pend("deleteTransaction").map((p) => p.id))
    const localById = Object.fromEntries(state.transactions.map((x) => [x.id, x]))
    const halfStart = server.halfStart || state.halfStart
    const serverTx = (server.transactions ?? [])
        .filter((x) => !pendingDel.has(x.id))
        .map((x) => ({ ...x, amountKzt: num(x.amountKzt), amount: num(x.amount), covered: localById[x.id]?.covered ?? 0, pending: false }))
    const serverIds = new Set(serverTx.map((x) => x.id))
    const pendingAdd = new Set(pend("addTransaction").map((p) => p.id))
    const keep = state.transactions
        .filter((x) => !serverIds.has(x.id) && (x.date < halfStart || pendingAdd.has(x.id)))
        .map((x) => ({ ...x, pending: pendingAdd.has(x.id) }))
    const ritualIds = new Set(pend("completeRitual").map((p) => p.id))
    const serverMoves = (server.fundMoves ?? []).map((m) => ({ ...m, amountKzt: num(m.amountKzt) }))
    const moves = [...serverMoves, ...state.fundMoves.filter((m) => m.ritualId && ritualIds.has(m.ritualId))]
    const pendingPaid = pend("markPaid")
    const payIds = new Set((server.payments ?? []).map((p) => p.id))
    const hasSettings = server.settings && Array.isArray(server.settings.income)
    const funds = Array.isArray(server.funds) ? server.funds.filter((f) => !isTrue(f.archived)).map((f) => normalizeFund(f)) : state.funds
    const debts = Array.isArray(server.debts) ? server.debts.map((d) => normalizeDebt(d)).filter((d) => d.payments !== 0) : state.debts
    const ritualPending = ritualIds.size > 0
    return {
        ...state,
        loaded: true,
        funds,
        debts,
        settings: hasSettings && !getQueue().some((x) => x.action === "saveSettings") ? { ...emptySettings(), ...server.settings } : state.settings,
        halfStart: ritualPending ? state.halfStart : halfStart,
        cardBalanceStart: ritualPending ? state.cardBalanceStart : server.cardBalanceStart != null ? num(server.cardBalanceStart) : state.cardBalanceStart,
        closed: ritualPending ? state.closed : (server.ritualsLast?.summary?.closed ?? []),
        bootstrap: server.ritualsLast ? false : state.bootstrap,
        transactions: [...keep, ...serverTx],
        fundMoves: moves,
        payments: [...(server.payments ?? []), ...state.payments.filter((p) => !payIds.has(p.id) && pendingPaid.some((q) => q.id === p.id))],
        events: server.events ?? state.events,
        paydays: server.paydays ?? state.paydays,
    }
}

function reducer(state, a) {
    switch (a.type) {
        case "addTx":
            return { ...state, transactions: [{ ...a.tx, pending: true }, ...state.transactions] }
        case "delTx": {
            const tx = state.transactions.find((x) => x.id === a.id && !x.deleted)
            if (!tx) return state
            return {
                ...state,
                transactions: state.transactions.map((x) => (x.id === a.id ? { ...x, deleted: true } : x)),
                // баланс фонда с сервера уже включает эту трату — возвращаем её, не дожидаясь синхронизации
                funds:
                    tx.fundId && !tx.pending
                        ? state.funds.map((f) => (f.id === tx.fundId ? { ...f, balance: f.balance + tx.amountKzt } : f))
                        : state.funds,
            }
        }
        case "settings":
            return { ...state, settings: a.settings }
        case "cover":
            return { ...state, covers: [...state.covers, a.cover] }
        case "uncover":
            return { ...state, covers: state.covers.filter((c) => c.id !== a.id) }
        case "paid":
            return { ...state, payments: [...state.payments.filter((p) => p.id !== a.mark.id), a.mark] }
        case "unpaid":
            return { ...state, payments: state.payments.filter((p) => p.id !== a.id) }
        case "ritual":
            return {
                ...state,
                fundMoves: [...state.fundMoves, ...a.moves],
                halfStart: a.halfStart,
                closed: a.closed,
                cardBalanceStart: a.cardBalanceStart,
                reserveIn: (state.reserveIn ?? 0) + a.toReserve,
                bootstrap: false,
            }
        case "merge":
            return merge(state, a.server)
        default:
            return state
    }
}

const Ctx = createContext(null)

export function StoreProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, null, load)
    const stateRef = useRef(state)
    stateRef.current = state
    const [syncError, setSyncError] = useState(false)
    const [syncTick, setSyncTick] = useState(0)
    // ok — пускаем, enter — ввести код, setup — придумать (сервер сказал, что кода ещё нет)
    const [pin, pinMode] = useState(() => (pinExpired() ? "enter" : "ok"))
    useEffect(() => {
        setPinListener(() => pinMode("enter"))
        return () => setPinListener(null)
    }, [])
    const retry = useCallback(() => {
        setSyncError(false)
        setSyncTick((n) => n + 1)
    }, [])
    const pinPassed = useCallback(() => {
        pinMode("ok")
        retry()
    }, [retry])

    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(state))
        } catch {
            // нет доступа к хранилищу — работаем в памяти
        }
    }, [state])

    // Старт и возвращение онлайн: отправляем очередь, потом тянем состояние сервера.
    useEffect(() => {
        if (!apiEnabled) return undefined
        let alive = true
        const sync = async () => {
            try {
                await flush()
                if (getQueue().length && stateRef.current.loaded) return
                const server = await getState()
                if (alive && server) {
                    dispatch({ type: "merge", server })
                    setSyncError(false)
                    if (server.pinSet === false) pinMode("setup")
                }
            } catch (e) {
                if (e.code === "pin_required") return
                console.warn("kapusta: sync", e.message)
                if (alive) setSyncError(true)
            }
        }
        sync()
        window.addEventListener("online", sync)
        return () => {
            alive = false
            window.removeEventListener("online", sync)
        }
    }, [syncTick])

    const actions = useMemo(() => {
        const send = (action, payload) => {
            if (enqueue(action, payload)) flush()
        }
        // date и createdAt передают только правка и возврат удалённой: запись остаётся в своём дне
        const addTransaction = ({ amountKzt, amount, currency = "₸", rate = 1, budgetId, fundId, note = "", covered = 0, date = todayISO(), createdAt }) => {
            const tx = {
                id: uid("t"),
                createdAt: createdAt ?? new Date().toISOString(),
                date,
                amountKzt,
                amount,
                currency,
                rate,
                budgetId: fundId ? "" : budgetId,
                fundId: fundId ?? "",
                note,
                covered,
            }
            dispatch({ type: "addTx", tx })
            const { id } = tx
            send("addTransaction", { id, date, amountKzt, amount, currency, rate, budgetId: tx.budgetId, fundId: tx.fundId, note, covered })
            return id
        }
        const deleteTransaction = (id) => {
            dispatch({ type: "delTx", id })
            send("deleteTransaction", { id })
        }
        const findTx = (id) => stateRef.current.transactions.find((x) => x.id === id && !x.deleted)
        return {
            addTransaction,
            deleteTransaction,
            // Удаляет и возвращает функцию отмены: сервер помнит удалённый id, поэтому возврат — новая запись.
            removeTransaction(id) {
                const tx = findTx(id)
                if (!tx) return () => {}
                deleteTransaction(id)
                return () => addTransaction(tx)
            },
            // Правка = новая запись с той же датой + удаление старой. Сначала добавляем: при обрыве трата не пропадёт.
            editTransaction(id, { amountKzt, note }) {
                const tx = findTx(id)
                if (!tx) return
                const same = amountKzt === Math.round(tx.amountKzt)
                addTransaction({
                    ...tx,
                    ...(same ? {} : { amountKzt, amount: amountKzt, currency: "₸", rate: 1 }),
                    covered: Math.min(tx.covered ?? 0, Math.max(0, amountKzt)),
                    note,
                })
                deleteTransaction(id)
            },
            saveSettings(settings) {
                dispatch({ type: "settings", settings })
                send("saveSettings", { settings })
            },
            // Возвращает функцию отмены.
            addCover({ budgetId, fromId, amount }) {
                const id = uid("c")
                dispatch({ type: "cover", cover: { id, date: todayISO(), budgetId, fromId, amount } })
                return () => dispatch({ type: "uncover", id })
            },
            markPaid(item) {
                const mark = {
                    id: item.id,
                    date: todayISO(),
                    paymentId: item.paymentId,
                    title: item.title,
                    amount: item.amount,
                    currency: item.currency ?? "₸",
                    rate: item.rate ?? 1,
                    amountKzt: item.tenge,
                    paidAt: new Date().toISOString(),
                }
                dispatch({ type: "paid", mark })
                const { paidAt, ...payload } = mark
                send("markPaid", payload)
            },
            unmarkPaid(id) {
                dispatch({ type: "unpaid", id })
                dequeue("markPaid", id)
            },
            completeRitual({ income, toReserve, toSavings, leftoverChoice, contributions, summary }) {
                const s = stateRef.current
                const { ritual } = derive(s)
                const id = uid("r")
                const date = todayISO()
                const halfStart = ritual.start
                const closed = closedBy(s, halfStart)
                const cardBalanceStart = ritual.budgets.reduce((sum, b) => sum + b.plan, 0)
                const moves = contributions
                    .filter((c) => c.amountKzt > 0)
                    .map((c) => ({ id: uid("m"), date: halfStart, fundId: c.fundId, amountKzt: c.amountKzt, type: "contribution", note: "", ritualId: id, local: true }))
                dispatch({ type: "ritual", moves, halfStart, closed, cardBalanceStart, toReserve })
                send("completeRitual", {
                    id,
                    date,
                    incomeFact: income,
                    toReserve,
                    toSavings,
                    leftoverChoice,
                    contributions,
                    halfStart,
                    cardBalanceStart,
                    summary: { ...summary, closed },
                })
            },
            exportJson: () => exportJson(stateRef.current),
            exportCsv: () => exportCsv(stateRef.current),
        }
    }, [])

    const view = useMemo(() => derive(state), [state])
    const ready = state.loaded
    const value = useMemo(() => ({ state, ready, syncError, retry, pin, pinMode, pinPassed, ...view, ...actions }), [state, ready, syncError, retry, pin, pinPassed, view, actions])
    return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

StoreProvider.propTypes = { children: PropTypes.node }

export const useStore = () => useContext(Ctx)
