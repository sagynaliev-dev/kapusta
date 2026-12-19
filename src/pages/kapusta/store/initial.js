import { initialSettings, emptySettings } from "../settingsData"
import { initialFunds, initialDebts, initialDreams } from "../fundsData"
import { apiEnabled } from "./api"
import { toISO, parseISO } from "./dates"

// Начало текущей половины: последнее 1-е или 15-е число.
const currentHalfStart = () => {
    const now = new Date()
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() >= 15 ? 15 : 1, 12)
    return toISO(parseISO(toISO(d)))
}

// С API стартуем пустыми и ждём getState (без мок-цифр). Без API — выдуманное демо.
export const initialState = () => ({
    v: 2,
    loaded: !apiEnabled,
    settings: apiEnabled ? emptySettings() : initialSettings(),
    funds: apiEnabled ? [] : initialFunds(),
    debts: apiEnabled ? [] : initialDebts(),
    dreams: apiEnabled ? [] : initialDreams(),
    transactions: [], // { id, createdAt, date, amountKzt, amount, currency, rate, budgetId, fundId, note, covered, deleted, pending }
    fundMoves: [], // { id, date, fundId, amountKzt, type, note, ritualId, local }
    payments: [], // отметки: { id, date, paymentId, title, amount, currency, rate, amountKzt, paidAt }
    events: [], // { id, date, title, fundId, budgetKzt, note, done }
    covers: [], // «взять из Свободно» по Пульсу: { id, date, budgetId, amount }
    halfStart: currentHalfStart(),
    cardBalanceStart: apiEnabled ? 0 : 250000,
    reserveIn: 0, // сколько перевели в «Отложенное» ритуалами (локально)
    bootstrap: apiEnabled, // пока не пройден первый ритуал: один бюджет «Свободно»
})
