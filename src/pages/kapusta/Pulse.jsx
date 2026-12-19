import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"
import { RegularButton } from "../../components/Button"

import PulseHero from "./PulseHero"
import { fmt } from "./money"
import { FREE_ID } from "./data"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

function BudgetBar({ left, plan }) {
    const ratio = Math.max(0, Math.min(1, left / plan))
    return (
        <span className={styles.bar}>
            <span
                className={cx(styles.barFill, left < 0 && styles.barMinus)}
                style={{ transform: `scaleX(${left < 0 ? 1 : ratio})` }}
            />
        </span>
    )
}

BudgetBar.propTypes = {
    left: PropTypes.number.isRequired,
    plan: PropTypes.number.isRequired,
}

function RitualBanner({ onStart, step }) {
    return (
        <div className={styles.ritual}>
            <Text
                apple={{ variant: "title3", weight: "semibold" }}
                material={{ variant: "title2", weight: "medium" }}
            >
                {t("ritualTitle")}
            </Text>
            <div className={styles.muted}>
                <Text
                    apple={{ variant: "subheadline1" }}
                    material={{ variant: "subheadline2" }}
                >
                    {t("ritualText")}
                </Text>
            </div>
            <RegularButton
                variant="filled"
                label={step > 0 ? t("ritualContinue", { n: step + 1 }) : t("ritualButton")}
                onClick={onStart}
            />
        </div>
    )
}

RitualBanner.propTypes = { onStart: PropTypes.func, step: PropTypes.number }

export default function Pulse({ data, onBudget, onRitual, onCover, ritualStep = 0 }) {
    const { budgets, period, ahead } = data

    return (
        <div className={styles.screen}>
            {data.ritual && <RitualBanner onStart={onRitual} step={ritualStep} />}
            <PulseHero budgets={budgets} period={period} />

            <SectionList>
                <SectionList.Item header={t("budgetsHeader", { payday: period.payday })}>
                    {budgets.map((b) => (
                        <Cell
                            key={b.id}
                            onClick={() => onBudget(b)}
                            end={
                                <div
                                    className={cx(
                                        styles.endAmount,
                                        b.left < 0 && styles.warn
                                    )}
                                >
                                    <Cell.End
                                        label={
                                            t(b.left < 0 ? "budgetMinus" : "budgetLeft", {
                                                amount: fmt(Math.abs(b.left)),
                                            }, { capitalize: false })
                                        }
                                        caption={t(b.left < 0 ? "budgetMinusOf" : "budgetOf", { plan: fmt(b.plan) }, { capitalize: false })}
                                    />
                                </div>
                            }
                        >
                            <Cell.Text
                                title={b.name}
                                description={
                                    b.left < 0 && b.id !== FREE_ID ? (
                                        <span
                                            className={styles.link}
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onCover(b)
                                            }}
                                        >
                                            {t("pulseCover")}
                                        </span>
                                    ) : (
                                        <BudgetBar left={b.left} plan={b.plan} />
                                    )
                                }
                            />
                        </Cell>
                    ))}
                </SectionList.Item>

                {ahead.length > 0 ? (
                    <SectionList.Item header={t("aheadHeader", { payday: period.payday })}>
                        {ahead.map((a) => (
                            <Cell
                                key={a.id}
                                end={<Cell.End label={`${fmt(a.amount)}\u00a0₸`} />}
                            >
                                <Cell.Text
                                    title={a.title}
                                    description={t("aheadItem", { date: a.date, source: a.source })}
                                />
                            </Cell>
                        ))}
                    </SectionList.Item>
                ) : (
                    <SectionList.Item>
                        <Cell>
                            <Cell.Text
                                title={t("pulseNextPayday", period)}
                            />
                        </Cell>
                    </SectionList.Item>
                )}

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
}
