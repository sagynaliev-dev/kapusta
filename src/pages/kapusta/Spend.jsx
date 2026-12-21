import { useEffect, useRef, useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"
import { Calligraph } from "calligraph"
import { LazyMotion } from "motion/react"

import Tappable from "../../components/Tappable"

import { fmt } from "./money"
import { FREE_ID } from "./data"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Анимация набора суммы — как в Wallet (prototypes/GramWallet/AmountField): Calligraph «печатает» цифры.
const TYPING = { variant: "text", animation: "smooth", trend: 1, drift: { x: 0 } }
// Calligraph «text» рендерит полный motion-компонент, а глобальный LazyMotion в проекте strict —
// даём сумме свой нестрогий LazyMotion с теми же фичами.
const loadFeatures = () => import("../../components/MotionProvider/features").then((m) => m.default)

// Лист «Новая трата» по макету Figma (22.12.2026): сумма → заметка → «Записать».
// Выбор «на что», валюта и кейс «не хватает» пока не показываем (решение 22.12.2026) —
// полная версия лежит в SpendFull.jsx. Трата пишется в последний бюджет (по умолчанию Свободно).
export default function Spend({ budgets, period, initialSource, onClose, onRecord }) {
    const [raw, setRaw] = useState("")
    const [comment, setComment] = useState("")
    const [focused, setFocused] = useState(false)
    const inputRef = useRef(null)

    // Клавиатура сразу: фокус в поле суммы при открытии (на iOS его «передаёт» прокси-поле из index.jsx).
    useEffect(() => {
        inputRef.current?.focus({ preventScroll: true })
    }, [])

    const amount = Number(raw) || 0
    const sourceId = initialSource?.type === "budget" ? initialSource.id : FREE_ID
    const budget = budgets.find((b) => b.id === sourceId) ?? budgets.find((b) => b.id === FREE_ID) ?? budgets[0]
    const left = (budget?.left ?? 0) - amount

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
        <div className={styles.spend}>
            <div className={styles.spendHead}>
                <div className={styles.spendTitle}>{t("sheetTitle")}</div>
                <Tappable as="button" type="button" aria-label={t("closeAria")} className={styles.spendClose} onClick={onClose}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                </Tappable>
            </div>

            <div className={styles.spendAmountZone}>
                <div className={cx(styles.spendAmount, !amount && styles.spendAmountBlank)}>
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

            <input
                className={styles.spendNote}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t("commentPlaceholder")}
                enterKeyHint="done"
            />

            <Tappable as="button" type="button" className={styles.spendSubmit} onClick={submit}>
                {t("btnSubmit")}
            </Tappable>
        </div>
    )
}

Spend.propTypes = {
    budgets: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    initialSource: PropTypes.object,
    onClose: PropTypes.func.isRequired,
    onRecord: PropTypes.func.isRequired,
}
