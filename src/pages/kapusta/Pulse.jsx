import PropTypes from "prop-types"
import cx from "clsx"

import Tappable from "../../components/Tappable"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import Richbox from "../../components/Richbox"
import PulseHero from "./PulseHero"
import { fmt } from "./money"
import { FREE_ID } from "./data"
import { t } from "./texts"

import homeIcon from "./icons/budgets/home.png"
import foodIcon from "./icons/budgets/food.png"
import smallIcon from "./icons/budgets/small.png"
import funIcon from "./icons/budgets/fun.png"
import freeIcon from "./icons/budgets/free.png"

import * as styles from "./Kapusta.module.scss"

// Индикатор потраченного (Richbox): ничего не потрачено → empty, четверти → 25/50/75 %, сверх лимита → warning.
// Ровно весь лимит (100 %) — тоже 75 %: в Richbox нет «полного» состояния без символа.
export function spentState(b) {
    if (b.left < 0) return "warning"
    if (!b.plan) return "empty"
    const spent = (b.plan - b.left) / b.plan
    if (spent <= 0) return "empty"
    if (spent < 0.375) return "progress-25"
    if (spent < 0.625) return "progress-50"
    return "progress-75"
}

// Иконки бюджетов из Assets (ужаты до 120px). Для бюджетов без своей иконки — пусто.
const BUDGET_ICONS = { home: homeIcon, food: foodIcon, small: smallIcon, fun: funIcon, free: freeIcon }

// Карточка «День зарплаты» (макет Figma 22.12.2026): белая, радиус 26, кнопка-пилюля.
function RitualBanner({ onStart, step }) {
    return (
        <div className={styles.ritual}>
            <div className={styles.ritualTitle}>{t("ritualTitle")}</div>
            <div className={styles.ritualText}>{t("ritualText")}</div>
            <Tappable as="button" type="button" className={styles.ritualButton} onClick={onStart}>
                {step > 0 ? t("ritualContinue", { n: step + 1 }) : t("ritualButton")}
            </Tappable>
        </div>
    )
}

RitualBanner.propTypes = { onStart: PropTypes.func, step: PropTypes.number }

export default function Pulse({ data, onBudget, onRitual, onCover, ritualStep = 0, headerStart, headerEnd }) {
    const { budgets, period } = data

    return (
        <div className={styles.screen}>
            <PulseHero budgets={budgets} period={period} start={headerStart} end={headerEnd} />
            {data.ritual && <RitualBanner onStart={onRitual} step={ritualStep} />}

            <SectionList>
                <SectionList.Item header={t("budgetsHeader", { payday: period.payday })}>
                    {budgets.map((b) => {
                        const minus = b.left < 0
                        const icon = BUDGET_ICONS[b.id]
                        return (
                            <Cell
                                key={b.id}
                                onClick={() => onBudget(b)}
                                data-budget-row
                                start={icon ? <img src={icon} alt="" className={styles.budgetIcon} /> : null}
                                end={<Richbox state={spentState(b)} decorative />}
                            >
                                <Cell.Text
                                    title={<span className={styles.budgetTitle}>{b.name}</span>}
                                    description={
                                        <span className={styles.budgetLine}>
                                            <span className={cx(minus && styles.warnText)}>
                                                {t(minus ? "budgetMinusLine" : "budgetLeftLine", {
                                                    amount: fmt(Math.abs(b.left)),
                                                    plan: fmt(b.plan),
                                                })}
                                            </span>
                                            {minus && b.id !== FREE_ID && (
                                                <span
                                                    className={styles.link}
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        onCover(b)
                                                    }}
                                                >
                                                    {t("pulseCover")}
                                                </span>
                                            )}
                                        </span>
                                    }
                                />
                            </Cell>
                        )
                    })}
                </SectionList.Item>

            </SectionList>
        </div>
    )
}

Pulse.propTypes = {
    data: PropTypes.object.isRequired,
    onBudget: PropTypes.func,
    onRitual: PropTypes.func,
    onCover: PropTypes.func,
    ritualStep: PropTypes.number,
    headerStart: PropTypes.node,
    headerEnd: PropTypes.node,
}
