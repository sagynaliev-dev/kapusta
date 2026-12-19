import { useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"

import PanelHeader from "../../components/PanelHeader"
import { RegularButton } from "../../components/Button"
import { useSnackbar } from "../../components/Snackbar"

import { StepIncome, StepLife, StepReserve, StepAhead, StepSummary } from "./RitualSteps"
import { t } from "./texts"
import { totalPlan } from "./money"
import { splitExtra, claudeSummary } from "./ritualData"
import { fundShortfalls } from "./aheadData"

import * as styles from "./Kapusta.module.scss"

const STEPS = 5
const PRIMARY = ["ritualBtnIncome", "ritualBtnLife", "ritualBtnReserve", "ritualBtnNext", "ritualBtnDone"]

// Ритуал выплаты (IA §5.5): 5 шагов, прогресс сверху. Шаг хранится снаружи,
// чтобы после закрытия можно было «Продолжить с шага N».
export default function Ritual({ step, setStep, budgets, funds, period, ctx, feed, onClose, onNotYet, onFinish }) {
    const { expectedIncome: EXPECTED_INCOME, nextPayday: NEXT_PAYDAY, prev: PREV_HALF } = ctx
    const snackbar = useSnackbar()
    const [raw, setRaw] = useState(String(EXPECTED_INCOME))
    const [target, setTarget] = useState("cushion")

    const income = Number(raw) || 0
    const life = totalPlan(budgets)
    const reserve = Math.max(0, income - life)
    const extra = income > EXPECTED_INCOME ? splitExtra(income - EXPECTED_INCOME, funds) : []
    const savings = Math.min(
        reserve,
        funds.reduce((s, f) => s + (f.startsIn ? 0 : f.contribution), 0) + extra.reduce((s, e) => s + e.amount, 0)
    )
    const leftover = ctx.leftover

    const aheadItems = ctx.nextItems.filter((i) => i.type === "event" || i.type === "payment")
    const short = fundShortfalls(feed, funds)
    const fundGen = Object.fromEntries(funds.map((f) => [f.id, f.gen ?? f.name]))

    const next = () => {
        if (step < STEPS - 1) return setStep(step + 1)
        onFinish({ extra, leftover, target, income, toReserve: Math.max(0, reserve - savings), toSavings: savings })
    }

    const copyForClaude = async () => {
        const text = claudeSummary({ income, life, reserve: reserve - savings, savings, budgets, prev: PREV_HALF, leftover })
        try {
            await navigator.clipboard.writeText(text)
        } catch {
            // В прототипе без доступа к буферу просто показываем тост.
        }
        snackbar.show({ title: t("ritualCopiedToast") })
    }

    return (
        <div className={styles.sheet}>
            <PanelHeader
                left={step > 0 ? <PanelHeader.BackIcon /> : undefined}
                onLeft={step > 0 ? () => setStep(step - 1) : undefined}
                right={<PanelHeader.CloseIcon />}
                onRight={onClose}
            >
                {t("ritualStep", { n: step + 1, total: STEPS })}
            </PanelHeader>
            <div className={styles.steps}>
                {Array.from({ length: STEPS }, (_, i) => (
                    <span key={i} className={cx(styles.stepDot, i <= step && styles.stepDotOn)} />
                ))}
            </div>

            {step === 0 && <StepIncome raw={raw} setRaw={setRaw} expected={EXPECTED_INCOME} />}
            {step === 1 && <StepLife budgets={budgets} life={life} period={period} />}
            {step === 2 && <StepReserve reserve={reserve} savings={savings} funds={funds} extra={extra} nextPayday={NEXT_PAYDAY} halfPayments={ctx.payments} />}
            {step === 3 && <StepAhead items={aheadItems} short={short} fundGen={fundGen} period={period} />}
            {step === 4 && (
                <StepSummary
                    budgets={budgets}
                    prev={PREV_HALF}
                    leftover={leftover}
                    target={target}
                    setTarget={setTarget}
                />
            )}

            <div className={styles.stepActions}>
                <RegularButton variant="filled" label={t(PRIMARY[step])} isFill disabled={!income} onClick={next} />
                {step === 0 && <RegularButton variant="outlined" label={t("ritualBtnNotYet")} isFill onClick={onNotYet} />}
                {step === 4 && (
                    <RegularButton variant="outlined" label={t("ritualBtnClaude")} isFill onClick={copyForClaude} />
                )}
            </div>
        </div>
    )
}

Ritual.propTypes = {
    step: PropTypes.number.isRequired,
    setStep: PropTypes.func.isRequired,
    budgets: PropTypes.array.isRequired,
    funds: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    ctx: PropTypes.object.isRequired,
    feed: PropTypes.array.isRequired,
    onClose: PropTypes.func.isRequired,
    onNotYet: PropTypes.func.isRequired,
    onFinish: PropTypes.func.isRequired,
}
