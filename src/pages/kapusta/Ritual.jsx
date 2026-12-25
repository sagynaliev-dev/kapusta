import { useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"

import Tappable from "../../components/Tappable"
import { RegularButton } from "../../components/Button"
import { useSnackbar } from "../../components/Snackbar"

import {
    StepIncome,
    StepLife,
    StepReserve,
    StepAhead,
    StepSummary,
} from "./RitualSteps"
import { t } from "./texts"
import { totalPlan } from "./money"
import { splitExtra, splitReserve, claudeSummary } from "./ritualData"
import { fundShortfalls } from "./aheadData"
import XmarkIcon from "./icons/Xmark.svg?react"

import * as styles from "./Kapusta.module.scss"

// Скрыто до следующего захода (решение 22.12.2026), код оставлен:
// правка суммы и «Ещё не пришло» на шаге 1; шаг 5 «Как прошла половина» с выбором, куда деть остаток (пока он всегда идёт в Подушку).
const EDIT_INCOME = false
const SUMMARY_STEP = false

const STEPS = SUMMARY_STEP ? 5 : 4
const PRIMARY = [
    "ritualBtnIncome",
    "ritualBtnLife",
    "ritualBtnReserve",
    "ritualBtnNext",
]

// Ритуал выплаты (IA §5.5) по макету Figma 22.12.2026: отдельный экран, прогресс сверху.
// Шаг хранится снаружи: там же «Назад» Telegram и «Продолжить с шага N».
export default function Ritual({
    step,
    setStep,
    budgets,
    funds,
    ctx,
    feed,
    onClose,
    onNotYet,
    onFinish,
}) {
    const { expectedIncome, nextPayday, prev, leftover } = ctx
    const snackbar = useSnackbar()
    const [raw, setRaw] = useState(null) // null — сумму не правили
    // Остаток половины идёт в Подушку: без шага 5 — отдельной строкой на шаге 3 (решение Б10, 25.12.2026).
    const cushion = funds.find((f) => f.kind === "cushion")
    const [target, setTarget] = useState(cushion?.id ?? "")
    const carry = !SUMMARY_STEP && cushion ? leftover : 0

    const income = raw === null ? expectedIncome : Number(raw) || 0
    const life = totalPlan(budgets)
    const extra =
        income > expectedIncome
            ? splitExtra(income - expectedIncome, funds)
            : []
    const { reserve, toReserve, toSavings } = splitReserve({
        income,
        expected: expectedIncome,
        life,
        contributions: funds.reduce(
            (s, f) => s + (f.startsIn ? 0 : f.contribution),
            0
        ),
        extra: extra.reduce((s, e) => s + e.amount, 0),
    })

    const aheadItems = ctx.nextItems.filter(
        (i) => i.type === "event" || i.type === "payment"
    )
    const payments = aheadItems.filter((i) => i.type === "payment")

    const next = () => {
        if (!income) return
        if (step < STEPS - 1) setStep(step + 1)
        else
            onFinish({
                extra,
                leftover,
                target,
                income,
                toReserve,
                toSavings: toSavings + carry,
            })
    }

    const copyForClaude = async () => {
        const text = claudeSummary({
            income,
            life,
            reserve: toReserve,
            savings: toSavings,
            budgets,
            prev,
            leftover,
        })
        try {
            await navigator.clipboard.writeText(text)
        } catch {
            // В прототипе без доступа к буферу просто показываем тост.
        }
        snackbar.show({ title: t("ritualCopiedToast") })
    }

    return (
        <div className={styles.ritualScreen}>
            <div className={styles.ritualHead}>
                <div className={styles.spendTitle}>
                    {t("ritualScreenTitle")}
                </div>
                <Tappable
                    as="button"
                    type="button"
                    className={styles.ritualClose}
                    aria-label={t("closeAria")}
                    onClick={onClose}
                >
                    <XmarkIcon />
                </Tappable>
            </div>
            <div
                className={styles.ritualProgress}
                role="img"
                aria-label={t("ritualStep", { n: step + 1, total: STEPS })}
            >
                {Array.from({ length: STEPS }, (_, i) => (
                    <span
                        key={i}
                        className={cx(i <= step && styles.ritualProgressOn)}
                    />
                ))}
            </div>

            {/* key — новый шаг открывается с начала, а не с прокрутки прошлого */}
            <div key={step} className={styles.ritualBody}>
                {step === 0 && (
                    <StepIncome
                        income={income}
                        expected={expectedIncome}
                        onChange={EDIT_INCOME ? setRaw : undefined}
                    />
                )}
                {step === 1 && (
                    <StepLife
                        budgets={budgets}
                        life={life}
                        payday={nextPayday}
                    />
                )}
                {step === 2 && (
                    <StepReserve
                        reserve={reserve + carry}
                        toReserve={toReserve}
                        toSavings={toSavings + carry}
                        carry={carry}
                        cushion={cushion}
                        funds={funds}
                        extra={extra}
                        payday={nextPayday}
                        payments={payments}
                    />
                )}
                {step === 3 && (
                    <StepAhead
                        items={aheadItems}
                        short={fundShortfalls(feed, funds)}
                        funds={funds}
                        payday={nextPayday}
                    />
                )}
                {step === 4 && (
                    <StepSummary
                        budgets={budgets}
                        funds={funds}
                        prev={prev}
                        leftover={leftover}
                        target={target}
                        setTarget={setTarget}
                    />
                )}

                <div className={styles.ritualActions}>
                    <Tappable
                        as="button"
                        type="button"
                        className={styles.spendSubmit}
                        onClick={next}
                    >
                        {t(
                            step === STEPS - 1 ? "ritualBtnDone" : PRIMARY[step]
                        )}
                    </Tappable>
                    {EDIT_INCOME && step === 0 && (
                        <RegularButton
                            variant="outlined"
                            label={t("ritualBtnNotYet")}
                            isFill
                            onClick={onNotYet}
                        />
                    )}
                    {step === 4 && (
                        <RegularButton
                            variant="outlined"
                            label={t("ritualBtnClaude")}
                            isFill
                            onClick={copyForClaude}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

Ritual.propTypes = {
    step: PropTypes.number.isRequired,
    setStep: PropTypes.func.isRequired,
    budgets: PropTypes.array.isRequired,
    funds: PropTypes.array.isRequired,
    ctx: PropTypes.object.isRequired,
    feed: PropTypes.array.isRequired,
    onClose: PropTypes.func.isRequired,
    onNotYet: PropTypes.func.isRequired,
    onFinish: PropTypes.func.isRequired,
}
