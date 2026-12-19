import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import ProgressBar from "./ProgressBar"
import { fmt } from "./money"
import { t } from "./texts"
import { goalStatus } from "./fundsData"

import * as styles from "./Kapusta.module.scss"

// Одна короткая строка статуса, только когда есть что сказать.
// Подробности (взнос, этап, сколько нужно в месяц) — в карточке фонда.
function statusLine(f) {
    if (f.kind === "goal") {
        const s = goalStatus(f)
        if (s.state === "behind") return { warn: true, text: t("goalBehindShort", { amount: fmt(s.behind) }) }
        if (s.state === "notStarted") return { text: t("goalNotStartedShort", { month: f.startsIn }) }
        if (s.state === "done") return { text: t("goalDone") }
        return null
    }
    const e = f.events?.[0]
    if (e && e.amount > f.balance)
        return { warn: true, text: t("fundShortShort", { amount: fmt(e.amount - f.balance), date: e.date }) }
    if (f.balance === 0) return { text: t("fundEmptyShort") }
    return null
}

// Строка как на Пульсе: название и полоска слева, сумма справа.
function FundRow({ fund, onOpen }) {
    const status = statusLine(fund)
    const hasTarget = Boolean(fund.target)
    return (
        <Cell
            onClick={() => onOpen(fund)}
            end={
                <div className={styles.endAmount}>
                    <Cell.End
                        label={`${fmt(fund.balance)}\u00a0₸`}
                        caption={
                            hasTarget
                                ? t("fundOf", { target: fmt(fund.target) }, { capitalize: false })
                                : undefined
                        }
                    />
                </div>
            }
        >
            <Cell.Text
                title={fund.name}
                description={
                    hasTarget || status ? (
                        <span className={styles.goalDesc}>
                            {hasTarget && <ProgressBar value={fund.balance} max={fund.target} />}
                            {status && (
                                <span className={cx(styles.multiline, status.warn && styles.warn)}>
                                    {status.text}
                                </span>
                            )}
                        </span>
                    ) : undefined
                }
            />
        </Cell>
    )
}

FundRow.propTypes = { fund: PropTypes.object.isRequired, onOpen: PropTypes.func.isRequired }

// Вкладка «Казна» (IA §5.3): сколько накоплено и успеваю ли я.
export default function Funds({ funds, dreams = [], period, onOpen }) {
    const targeted = funds.filter((f) => f.kind === "cushion" || f.kind === "goal")
    const permanent = funds.filter((f) => f.kind === "permanent")
    const total = funds.reduce((s, f) => s + f.balance, 0)
    const next = funds.reduce((s, f) => s + (f.startsIn ? 0 : f.contribution), 0)

    return (
        <div className={styles.screen}>
            <div className={styles.screenHead}>
                <Text
                    apple={{ variant: "title1", weight: "bold" }}
                    material={{ variant: "title1", weight: "medium" }}
                >
                    {t("treasuryTotal", { amount: fmt(total) })}
                </Text>
                <div className={styles.muted}>
                    <Text apple={{ variant: "subheadline1" }} material={{ variant: "subheadline2" }}>
                        {t("fundsNext", { payday: period.payday, amount: fmt(next) })}
                    </Text>
                </div>
            </div>

            <SectionList>
                <SectionList.Item header={t("goalsHeader")}>
                    {targeted.map((f) => (
                        <FundRow key={f.id} fund={f} onOpen={onOpen} />
                    ))}
                </SectionList.Item>

                <SectionList.Item header={t("permanentHeader")}>
                    {permanent.map((f) => (
                        <FundRow key={f.id} fund={f} onOpen={onOpen} />
                    ))}
                </SectionList.Item>

                {dreams.length > 0 && (
                <SectionList.Item header={t("dreamsHeader")}>
                    {dreams.map((d) => (
                        <Cell
                            key={d.id}
                            end={
                                <Cell.End
                                    label={
                                        d.price
                                            ? t("dreamPrice", { amount: fmt(d.price) })
                                            : t("dreamNoPrice")
                                    }
                                />
                            }
                        >
                            <Cell.Text title={d.name} />
                        </Cell>
                    ))}
                </SectionList.Item>
                )}
            </SectionList>
        </div>
    )
}

Funds.propTypes = {
    funds: PropTypes.array.isRequired,
    dreams: PropTypes.array,
    period: PropTypes.object.isRequired,
    onOpen: PropTypes.func.isRequired,
}
