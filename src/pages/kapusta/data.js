// Демо-данные прототипа: только выдуманные круглые цифры.
// Демо-состояния повторяют таблицы IA §5.7.

// Бюджеты демо-режима: выдуманные круглые суммы.
// loc — «в Доме», who + verb — «Дом уйдёт в минус». Для бюджетов с сервера формы строим по названию.
const KNOWN_FORMS = {
    home: { loc: "в Доме", verb: "Дом уйдёт" },
    food: { loc: "в Еде", verb: "Еда уйдёт" },
    small: { loc: "в Мелочах", verb: "Мелочи уйдут" },
    fun: { loc: "в Отдыхе", verb: "Отдых уйдёт" },
    weekend: { loc: "в Выходных", verb: "Выходные уйдут" },
    free: { loc: "в Свободно", verb: "Свободно уйдёт" },
}

// Бюджет из настроек (id, name, amount) → то, что рисуют экраны.
export const budgetView = (b) => ({
    id: b.id,
    name: b.name,
    plan: b.amount ?? b.plan ?? 0,
    ...(KNOWN_FORMS[b.id] ?? { loc: `в «${b.name}»`, verb: `«${b.name}» уйдёт` }),
})

export const BUDGETS = [
    { id: "home", name: "Дом", amount: 100000 },
    { id: "food", name: "Еда", amount: 80000 },
    { id: "small", name: "Мелочи", amount: 40000 },
    { id: "fun", name: "Отдых", amount: 30000 },
    { id: "free", name: "Свободно", amount: 50000 },
].map(budgetView)

export const FREE_ID = "free"
export { initialFunds, initialDebts, initialDreams } from "./fundsData"

// Курс для прогноза в демо-режиме (круглый, выдуманный).
export const SOM_RATE = 5

const withLeft = (lefts) => BUDGETS.map((b) => ({ ...b, left: lefts[b.id] }))

const DEC_PERIOD = {
    start: "15 декабря",
    payday: "1 января",
    daysLeft: 12,
    halfDays: 17,
}

const AHEAD_DEC = []

// day: "today" | "yesterday" | дата строкой. source — как в листе траты.
const b = (id) => ({ type: "budget", id })
const SPENDS_DEC = [
    { id: "s1", title: "Продукты", source: b("food"), amount: 8000, day: "today" },
    { id: "s2", title: "Такси", source: b("small"), amount: 2000, day: "today" },
    { id: "s3", title: "Кофе", source: b("small"), amount: 1000, day: "yesterday" },
    { id: "s4", title: "Кино и ужин", source: b("fun"), amount: 12000, day: "yesterday" },
    { id: "s5", title: "Аптека", source: b("home"), amount: 5000, day: "18 декабря" },
    { id: "s7", title: "Продукты", source: b("food"), amount: 10000, day: "17 декабря" },
    { id: "s8", title: "Сладости", source: b("small"), amount: 2000, day: "17 декабря" },
    { id: "s9", title: "Одежда", source: b("free"), amount: 5000, day: "16 декабря" },
    { id: "s10", title: "Боулинг", source: b("fun"), amount: 8000, day: "16 декабря" },
]

const NOW_BUDGETS = [{ ...BUDGETS.find((x) => x.id === "free"), plan: 50000, left: 50000 }]

export const PRESETS = [
    {
        id: "now",
        period: { ...DEC_PERIOD, halfDays: 12 },
        budgets: NOW_BUDGETS,
        ahead: [],
        spends: [],
    },
    {
        id: "normal",
        title: "Норма",
        description: "Остаток не меньше темпа",
        period: DEC_PERIOD,
        budgets: withLeft({ home: 75000, food: 55000, small: 30000, fun: 25000, free: 45000 }),
        ahead: AHEAD_DEC,
        spends: SPENDS_DEC,
    },
    {
        id: "faster",
        title: "Быстрее темпа",
        description: "В день теперь меньше плана",
        period: DEC_PERIOD,
        budgets: withLeft({ home: 50000, food: 20000, small: 10000, fun: 10000, free: 30000 }),
        ahead: AHEAD_DEC,
        spends: SPENDS_DEC,
    },
    {
        id: "budgetMinus",
        title: "Бюджет в минусе",
        description: "Отдых ушёл в минус",
        period: DEC_PERIOD,
        budgets: withLeft({ home: 70000, food: 50000, small: 30000, fun: -10000, free: 40000 }),
        ahead: AHEAD_DEC,
        spends: SPENDS_DEC,
    },
    {
        id: "overspent",
        title: "Перерасход половины",
        description: "Общий остаток меньше нуля",
        period: { ...DEC_PERIOD, daysLeft: 4 },
        budgets: withLeft({ home: 5000, food: -10000, small: -5000, fun: 0, free: -5000 }),
        ahead: [],
        spends: SPENDS_DEC,
    },
    {
        id: "lastDay",
        period: { ...DEC_PERIOD, daysLeft: 1 },
        budgets: withLeft({ home: 10000, food: 8000, small: 4000, fun: 3000, free: 5000 }),
        ahead: [],
        spends: SPENDS_DEC,
    },
    {
        id: "payday",
        title: "День выплаты",
        description: "Пришла зарплата, ритуал не пройден",
        ritual: true,
        period: {
            start: "1 января",
            payday: "15 января",
            daysLeft: 14,
            halfDays: 14,
        },
        budgets: BUDGETS.map((x) => ({ ...x, left: x.plan })),
        ahead: [
            {
                id: "a3",
                title: "Аренда",
                date: "15 января",
                amount: 100000,
                source: "из Отложенного",
            },
        ],
        spends: [],
    },
]
