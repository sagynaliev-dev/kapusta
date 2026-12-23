import { useEffect, useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"
import { Calligraph } from "calligraph"
import { LazyMotion } from "motion/react"
import { GlassButton, GlassSegmented, GlassSegmentedItem, GlassSurface } from "@moerat/liquid-glass/react"

import WebApp from "../../lib/twa"

import { fmt } from "./money"
import { FREE_ID } from "./data"
import { t } from "./texts"
import { ACCENT_GLASS } from "./glass"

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

// Лист «Новая трата» по макету Figma (22.12.2026): сумма → заметка → «Записать».
// Выбор «на что», валюта и кейс «не хватает» пока не показываем (решение 22.12.2026) —
// полная версия лежит в SpendFull.jsx. Трата пишется в последний бюджет (по умолчанию Свободно).
export default function Spend({ open, inputRef, budgets, period, initialSource, onRecord, onIncome }) {
    const [kind, setKind] = useState("spend")
    const [raw, setRaw] = useState("")
    const [comment, setComment] = useState("")
    const [focused, setFocused] = useState(false)
    const height = useVisibleHeight()

    // Экран живёт смонтированным; при закрытии сбрасываем ввод. Фокус ставит index.jsx прямо в тапе по «+»,
    // здесь — подстраховка для десктопа.
    useEffect(() => {
        if (open) inputRef.current?.focus({ preventScroll: true })
        else {
            setKind("spend")
            setRaw("")
            setComment("")
        }
    }, [open, inputRef])

    const amount = Number(raw) || 0
    const income = kind === "income"
    // доход всегда падает в «Свободно»
    const sourceId = !income && initialSource?.type === "budget" ? initialSource.id : FREE_ID
    const budget = budgets.find((b) => b.id === sourceId) ?? budgets.find((b) => b.id === FREE_ID) ?? budgets[0]
    const left = (budget?.left ?? 0) + (income ? amount : -amount)

    const hint = !amount
        ? t("spendIdle", { payday: period.payday })
        : left >= 0
          ? t("spendLeft", { payday: period.payday, amount: fmt(left) })
          : t("spendShort", { payday: period.payday, amount: fmt(-left) })

    // Кнопка всегда выглядит активной, но без суммы ничего не делает.
    const submit = () => {
        if (!amount || !budget) {
            inputRef.current?.focus({ preventScroll: true })
            return
        }
        if (income) {
            onIncome({ amount, comment: comment.trim() })
            return
        }
        onRecord({
            amount,
            source: { type: "budget", id: budget.id },
            mode: "plain",
            comment: comment.trim(),
            currency: "₸",
            rawAmount: amount,
            rate: 1,
        })
    }

    return (
        <div className={styles.spend} style={{ height }}>
            <div className={styles.spendHead}>
                <div className={styles.spendTitle}>{t("entryTitle")}</div>
            </div>

            {/* preventDefault — чтобы тап по переключателю не забирал фокус и клавиатура не закрывалась */}
            <GlassSegmented
                kind="radio"
                value={kind}
                onValueChange={setKind}
                className={styles.spendKind}
                onMouseDown={(e) => e.preventDefault()}
            >
                {["spend", "income"].map((id) => (
                    <GlassSegmentedItem key={id} value={id}>
                        {t(id === "spend" ? "kindSpend" : "kindIncome")}
                    </GlassSegmentedItem>
                ))}
            </GlassSegmented>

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
                <div className={styles.spendHint}>{hint}</div>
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

            <GlassSurface className={styles.spendNoteGlass} radius="capsule">
                <input
                    className={styles.spendNote}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t("commentPlaceholder")}
                    enterKeyHint="done"
                />
            </GlassSurface>

            <GlassButton {...ACCENT_GLASS} className={styles.spendSubmit} onClick={submit}>
                {t("btnSubmit")}
            </GlassButton>
        </div>
    )
}

Spend.propTypes = {
    open: PropTypes.bool,
    inputRef: PropTypes.shape({ current: PropTypes.any }).isRequired,
    budgets: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    initialSource: PropTypes.object,
    onRecord: PropTypes.func.isRequired,
    onIncome: PropTypes.func.isRequired,
}
