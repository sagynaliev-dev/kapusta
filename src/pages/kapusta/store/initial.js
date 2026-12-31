import { initialSettings, emptySettings } from "../settingsData"
import { initialFunds, initialDebts, initialDreams } from "../fundsData"
import { apiEnabled } from "./api"
import { halfOf, todayISO } from "./dates"

// Начало текущей половины: последняя выплата.
const currentHalfStart = () => halfOf(todayISO()).date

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
    covers: [], // перелив между лимитами: { id, date, budgetId (куда), fromId (откуда), amount }
    closed: [], // id записей, закрытых последним Ритуалом: дата новая, но учтены в прошлой половине
    paydays: [], // реальные даты выплат из листа «Выплаты»: { due, date }
    halfStart: currentHalfStart(),
    cardBalanceStart: apiEnabled ? 0 : 250000,
    reserveIn: 0, // сколько перевели в «Отложенное» ритуалами (локально)
    bootstrap: apiEnabled, // пока не пройден первый ритуал: один бюджет «Свободно»
})
