import { useEffect, useRef, useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"
import { Calligraph } from "calligraph"
import { LazyMotion } from "motion/react"

import Tappable from "../../components/Tappable"
import WebApp from "../../lib/twa"

import { iconOf } from "./icons"
import { fmt } from "./money"
import { FREE_ID } from "./data"
import { shiftSpend } from "./spendHint"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Анимация набора суммы — как в Wallet (prototypes/GramWallet/AmountField): Calligraph «печатает» цифры.
const TYPING = { variant: "text", animation: "smooth", trend: 1, drift: { x: 0 } }
// Calligraph «text» рендерит полный motion-компонент, а глобальный LazyMotion в проекте strict —
// даём сумме свой нестрогий LazyMotion с теми же фичами.
const loadFeatures = () => import("../../components/MotionProvider/features").then((m) => m.default)

// Видимая высота окна: при открытой клавиатуре меньше — как useViewportHeight в Wallet (Send),
// плюс visualViewport, потому что в полноэкранном Telegram на iOS клавиатура не всегда меняет viewportHeight.
function useVisibleHeight() {
    const read = () => Math.min(window.visualViewport?.height ?? window.innerHeight, WebApp.viewportHeight || Infinity)
    const [height, setHeight] = useState(read)
    useEffect(() => {
        let raf = 0
        const update = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(() => {
                setHeight(read())
                window.scrollTo(0, 0)
            })
        }
        window.visualViewport?.addEventListener("resize", update)
        window.addEventListener("resize", update)
        WebApp.onEvent?.("viewportChanged", update)
        return () => {
            cancelAnimationFrame(raf)
            window.visualViewport?.removeEventListener("resize", update)
            window.removeEventListener("resize", update)
            WebApp.offEvent?.("viewportChanged", update)
        }
    }, [])
    return height
}

// Ширина суммы в em — как amountEm в Wallet: длинное число уменьшает шрифт, а не вылезает за край.
const amountEm = (text) => {
    const digits = text.replace(/\D/g, "").length
    return Math.max(1, digits * 0.62 + (text.length - digits) * 0.3)
}

// Ряд категорий или фондов, листается вбок. Выбранную держим на виду: последняя в списке иначе прячется за краем.
function Categories({ items, label, selected, onPick, open }) {
    const rowRef = useRef(null)
    useEffect(() => {
        const row = rowRef.current
        const chip = row?.querySelector("[aria-pressed=true]")
        if (open && chip) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2
    }, [open, selected])
    return (
        // preventDefault на mousedown — чтобы тап не забирал фокус и клавиатура не закрывалась
        <div ref={rowRef} className={styles.spendCategories} role="group" aria-label={label} onMouseDown={(e) => e.preventDefault()}>
            {items.map((b) => {
                const icon = iconOf(b)
                return (
                    <button key={b.id} type="button" aria-pressed={b.id === selected} onClick={() => onPick(b.id)}>
                        {icon && <img src={icon} alt="" />}
                        {b.name}
                    </button>
                )
            })}
        </div>
    )
}

Categories.propTypes = {
    items: PropTypes.array.isRequired,
    label: PropTypes.string.isRequired,
    selected: PropTypes.string,
    onPick: PropTypes.func.isRequired,
    open: PropTypes.bool,
}

// Лист «Новая запись» по макетам Figma (9031:742, 9163:1797): сумма → категория → заметка → «Записать».
// «Из фонда» (9176:2706) — тот же экран, но в ряду постоянные фонды; бюджет половины не трогаем.
// Подушки здесь нет намеренно: она и валюта — в полной версии SpendFull.jsx (Казна → фонд).
// Сразу выбрана категория из initialSource: по которой тапнули на Пульсе или последняя.
// edit — запись из Истории: тот же экран, но меняем сумму и заметку. Удаление — свайпом в Истории.
export default function Spend({ open, inputRef, budgets, funds, period, initialSource, edit, onRecord, onIncome, onSave }) {
    const [kind, setKind] = useState("spend")
    const [raw, setRaw] = useState("")
    const [comment, setComment] = useState("")
    const [picked, setPicked] = useState(null)
    const [pickedFund, setPickedFund] = useState(null)
    const [focused, setFocused] = useState(false)
    const height = useVisibleHeight()

    // Экран живёт смонтированным; при закрытии сбрасываем ввод. Фокус ставит index.jsx прямо в тапе по «+»,
    // здесь — подстраховка для десктопа.
    useEffect(() => {
        if (open) {
            inputRef.current?.focus({ preventScroll: true })
            if (edit) {
                setKind(edit.amount < 0 ? "income" : "spend")
                setRaw(String(Math.round(Math.abs(edit.amount))))
                setComment(edit.note ?? "")
            }
        } else {
            setKind("spend")
            setRaw("")
            setComment("")
            setPicked(null)
            setPickedFund(null)
        }
    }, [open, inputRef, edit])

    const amount = Number(raw) || 0
    const income = kind === "income"
    // доход всегда падает в «Свободно»
    const sourceId = income ? FREE_ID : (picked ?? (initialSource?.type === "budget" ? initialSource.id : FREE_ID))
    const budget = budgets.find((b) => b.id === sourceId) ?? budgets.find((b) => b.id === FREE_ID) ?? budgets[0]
    const signed = income ? -amount : amount
    const permanentFunds = funds.filter((f) => f.kind === "permanent")
    const fromFund = !edit && kind === "fund"
    const fund = fromFund
        ? (permanentFunds.find((f) => f.id === pickedFund) ?? permanentFunds[0])
        : edit?.source.type === "fund"
          ? funds.find((f) => f.id === edit.source.id)
          : null
    let left = (fromFund ? (fund?.balance ?? 0) : (budget?.left ?? 0)) - signed
    if (edit) {
        const next = shiftSpend({ budgets, funds, spend: edit, amount: signed })
        left = fund
            ? next.funds.find((f) => f.id === fund.id).balance
            : next.budgets.find((b) => b.id === (income ? FREE_ID : edit.source.id)).left
    }

    const many = budgets.length > 1
    const category = (edit && !income ? budgets.find((b) => b.id === edit.source.id) : budget)?.name

    // не хватает в фонде — недостающее берём из «Свободно», кнопка говорит об этом заранее
    const topUp = fromFund && amount > 0 && left < 0

    const hint = !amount
        ? t(fromFund ? "spendFundIdle" : "spendIdle", { payday: period.payday })
        : fromFund
          ? t(topUp ? "spendFundShort" : "spendFundLeft", {
                fund: fund?.name,
                amount: fmt(Math.abs(left)),
            })
          : fund && left >= 0
            ? t("hintFundOk", { fundLoc: fund.loc, amount: fmt(left) })
            : fund
              ? t("hintFundShort", {
                    balance: fmt(left + amount),
                    amount: fmt(-left),
                })
              : left >= 0
                ? t(many ? "spendLeftIn" : "spendLeft", {
                      category,
                      payday: period.payday,
                      amount: fmt(left),
                  })
                : t(many ? "spendShortIn" : "spendShort", {
                      category,
                      payday: period.payday,
                      amount: fmt(-left),
                  })

    // Кнопка всегда выглядит активной, но без суммы ничего не делает.
    const submit = () => {
        if (!amount || !budget || (fromFund && !fund)) {
            inputRef.current?.focus({ preventScroll: true })
            return
        }
        if (edit) {
            onSave({ amount: signed, comment: comment.trim() })
            return
        }
        if (income) {
            onIncome({ amount, comment: comment.trim() })
            return
        }
        onRecord({
            amount,
            source: fromFund ? { type: "fund", id: fund.id } : { type: "budget", id: budget.id },
            mode: topUp ? "topupFree" : "plain",
            comment: comment.trim(),
            currency: "₸",
            rawAmount: amount,
            rate: 1,
        })
    }

    const kinds = [
        { id: "spend", label: t("kindSpend") },
        ...(permanentFunds.length ? [{ id: "fund", label: t("kindFund") }] : []),
        { id: "income", label: t("kindIncome") },
    ]

    return (
        <div className={styles.spend} style={{ height }}>
            <div className={styles.spendTitle}>{edit ? t(income ? "editIncomeTitle" : "editSpendTitle") : t("entryTitle")}</div>

            {/* preventDefault — чтобы тап по переключателю не забирал фокус и клавиатура не закрывалась */}
            {!edit && (
                <div
                    className={styles.spendKind}
                    style={{
                        "--kinds": kinds.length,
                        "--kind": kinds.findIndex((k) => k.id === kind),
                    }}
                    onPointerDown={(e) => e.preventDefault()}
                    onMouseDown={(e) => e.preventDefault()}
                >
                    <span className={styles.spendKindThumb} aria-hidden />
                    {kinds.map(({ id, label }) => (
                        <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>
                            {label}
                        </button>
                    ))}
                </div>
            )}

            <div className={styles.spendAmountZone}>
                <div
                    className={cx(styles.spendAmount, !amount && styles.spendAmountBlank)}
                    style={{ "--amount-em": amountEm(amount ? fmt(amount) : "0") }}
                >
                    <span className={styles.spendDigits}>
                        {amount ? (
                            <LazyMotion features={loadFeatures}>
                                <Calligraph {...TYPING}>{fmt(amount)}</Calligraph>
                            </LazyMotion>
                        ) : (
                            "0"
                        )}
                    </span>
                    {focused && <span className={styles.spendCaret} aria-hidden />}
                    <span className={styles.spendCurrency}>₸</span>
                </div>
                <div className={cx(styles.spendHint, fromFund && amount > 0 && styles.spendHintWide)}>{hint}</div>
                <input
                    ref={inputRef}
                    className={styles.spendInput}
                    value={raw}
                    onChange={(e) => setRaw(e.target.value.replace(/\D/g, "").replace(/^0+/, "").slice(0, 9))}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    inputMode="numeric"
                    autoComplete="off"
                    enterKeyHint="done"
                    aria-label={t("amountAria")}
                />
            </div>

            {many && !edit && kind === "spend" && (
                <Categories items={budgets} label={t("categoryAria")} selected={budget?.id} onPick={setPicked} open={open} />
            )}
            {fromFund && <Categories items={permanentFunds} label={t("fundAria")} selected={fund?.id} onPick={setPickedFund} open={open} />}

            <input
                className={styles.spendNote}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t("commentPlaceholder")}
                enterKeyHint="done"
            />

            <Tappable as="button" type="button" className={styles.spendSubmit} onClick={submit}>
                {t(edit ? "btnSave" : topUp ? "btnTopUpFree" : "btnSubmit")}
            </Tappable>
        </div>
    )
}

Spend.propTypes = {
    open: PropTypes.bool,
    inputRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
    budgets: PropTypes.array.isRequired,
    funds: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    initialSource: PropTypes.object,
    edit: PropTypes.object,
    onSave: PropTypes.func.isRequired,
    onRecord: PropTypes.func.isRequired,
    onIncome: PropTypes.func.isRequired,
}
