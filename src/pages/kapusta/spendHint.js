import { fmt, fmtSigned } from "./money"
import { FREE_ID } from "./data"
import { t } from "./texts"

// Подсказка в моменте для «＋ Трата» по таблице IA §5.7.
// Возвращает { tone, text, actions }. Если actions пуст, запись идёт
// основной кнопкой в режиме "plain".
// tone: "idle" | "ok" | "warn" | "info"
export function spendHint({ amount, source, budgets, funds, period, cushionOk }) {
    if (!amount || !source) {
        return {
            tone: "idle",
            text: t("hintIdle", period),
            actions: [],
        }
    }

    if (source.type === "budget") {
        const b = budgets.find((x) => x.id === source.id)
        const free = budgets.find((x) => x.id === FREE_ID)
        const after = b.left - amount
        const vars = { ...period, categoryLoc: b.loc, amount: fmt(Math.abs(after)) }

        if (after >= 0) {
            const almost = after < b.plan * 0.1
            return {
                tone: almost ? "warn" : "ok",
                text: t(almost ? "hintAlmost" : "hintOk", vars),
                actions: [],
            }
        }

        const deficit = -after
        const freeLeft = b.id === FREE_ID ? 0 : Math.max(0, free.left)
        if (freeLeft >= deficit) {
            return {
                tone: "warn",
                text: t("hintMinus", vars),
                actions: [
                    { id: "coverFree", label: t("btnCoverFree"), primary: true },
                    { id: "recordMinus", label: t("btnRecordMinus") },
                ],
            }
        }

        const totalAfter = budgets.reduce((s, x) => s + x.left, 0) - amount
        return {
            tone: "warn",
            text:
                totalAfter < 0
                    ? t("hintOverspend", { amount: fmt(-totalAfter) })
                    : t("hintMinus", vars).replace(/\s*Взять из Свободно\?$/, ""),
            actions: [{ id: "recordAnyway", label: t("btnRecordAnyway") }],
        }
    }

    const f = funds.find((x) => x.id === source.id)

    if (f.kind === "cushion" && !cushionOk) {
        return {
            tone: "info",
            text: t("hintCushion"),
            actions: [
                { id: "cushionYes", label: t("btnCushionYes"), primary: true },
                { id: "cushionNo", label: t("btnCushionNo") },
            ],
        }
    }

    const after = f.balance - amount
    if (after >= 0) {
        return {
            tone: "ok",
            text: t("hintFundOk", { fundLoc: f.loc, amount: fmt(after) }),
            actions: [],
        }
    }

    return {
        tone: "warn",
        text: t("hintFundShort", { balance: fmt(f.balance), amount: fmt(-after) }),
        actions: [{ id: "topupFree", label: t("btnTopUpFree"), primary: true }],
    }
}

// Доход падает в «Свободно»: растут и остаток, и лимит, чтобы не было «150 из 100».
export function applyIncome({ budgets, amount }) {
    const next = budgets.map((b) => (b.id === FREE_ID ? { ...b, plan: b.plan + amount, left: b.left + amount } : { ...b }))
    const free = next.find((b) => b.id === FREE_ID)
    return { budgets: next, toast: t("toastOk", { categoryLoc: free.loc, amount: fmtSigned(free.left) }) }
}

// Меняет сумму уже записанной траты или дохода (amount со знаком, 0 — удаление) в budgets/funds.
export function shiftSpend({ budgets, funds, spend, amount }) {
    const nextBudgets = budgets.map((b) => ({ ...b }))
    const nextFunds = funds.map((f) => ({ ...f }))
    const free = nextBudgets.find((b) => b.id === FREE_ID)
    if (spend.amount < 0) {
        free.plan += spend.amount - amount
        free.left += spend.amount - amount
        return { budgets: nextBudgets, funds: nextFunds }
    }
    const was = spend.covered ?? 0
    const covered = Math.min(was, amount)
    const back = spend.amount - was - (amount - covered)
    free.left += was - covered
    if (spend.source.type === "fund") nextFunds.find((f) => f.id === spend.source.id).balance += back
    else nextBudgets.find((b) => b.id === spend.source.id).left += back
    return { budgets: nextBudgets, funds: nextFunds }
}

// Применяет трату к состоянию. Возвращает новые budgets/funds и текст тоста.
export function applySpend({ budgets, funds, amount, source, mode }) {
    const nextBudgets = budgets.map((b) => ({ ...b }))
    const nextFunds = funds.map((f) => ({ ...f }))
    const free = nextBudgets.find((b) => b.id === FREE_ID)
    const done = (toast, covered = 0) => ({ budgets: nextBudgets, funds: nextFunds, toast, covered })

    if (source.type === "budget") {
        const b = nextBudgets.find((x) => x.id === source.id)
        b.left -= amount
        if (mode === "coverFree" && b.left < 0) {
            const deficit = -b.left
            free.left -= deficit
            b.left = 0
            return done(t("toastCovered", { amount: fmt(deficit) }), deficit)
        }
        return done(t("toastOk", { categoryLoc: b.loc, amount: fmtSigned(b.left) }))
    }

    const f = nextFunds.find((x) => x.id === source.id)
    if (mode === "topupFree" && amount > f.balance) {
        const shortfall = amount - f.balance
        free.left -= shortfall
        f.balance = 0
        return done(t("toastFundTopUp", { amount: fmt(shortfall) }), shortfall)
    }
    f.balance -= amount
    return done(t("toastFund", { fundLoc: f.loc, amount: fmt(f.balance) }))
}
