import PropTypes from "prop-types"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import { fmt } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

const dayLabel = (day) =>
    day === "today" ? t("dayToday") : day === "yesterday" ? t("dayYesterday") : day

// Траты текущей половины по дням, новые сверху.
export default function History({ data, funds, onSpend, onPrevious }) {
    const { spends, budgets, period } = data
    const budgetName = Object.fromEntries(budgets.map((b) => [b.id, b.name]))
    const fundName = Object.fromEntries(funds.map((f) => [f.id, f.name]))

    const days = []
    for (const s of spends) {
        let group = days.find((d) => d.day === s.day)
        if (!group) {
            group = { day: s.day, items: [], total: 0 }
            days.push(group)
        }
        group.items.push(s)
        group.total += Math.max(0, s.amount)
    }
    const total = spends.reduce((sum, s) => sum + Math.max(0, s.amount), 0)

    const describe = (s) => {
        const base =
            s.source.type === "budget"
                ? budgetName[s.source.id]
                : t("spendFromFund", { fund: fundName[s.source.id] })
        return s.covered
            ? `${base} · ${t("spendCovered", { amount: fmt(s.covered) }, { capitalize: false })}`
            : base
    }

    return (
        <div className={styles.screen}>
            <div className={styles.screenHead}>
                <Text
                    apple={{ variant: "title1", weight: "bold" }}
                    material={{ variant: "title1", weight: "medium" }}
                >
                    {t("historyTitle")}
                </Text>
                {spends.length > 0 && (
                    <div className={styles.muted}>
                        <Text
                            apple={{ variant: "subheadline1" }}
                            material={{ variant: "subheadline2" }}
                        >
                            {t("historySummary", { amount: fmt(total), start: period.start })}
                        </Text>
                    </div>
                )}
            </div>

            {spends.length === 0 ? (
                <div className={styles.empty}>
                    <Text
                        apple={{ variant: "title3", weight: "semibold" }}
                        material={{ variant: "title2", weight: "medium" }}
                    >
                        {t("historyEmpty")}
                    </Text>
                    <div className={styles.muted}>
                        <Text
                            apple={{ variant: "subheadline1" }}
                            material={{ variant: "subheadline2" }}
                        >
                            {t("historyEmptyText")}
                        </Text>
                    </div>
                </div>
            ) : (
                <SectionList>
                    {days.map((d) => (
                        <SectionList.Item
                            key={d.day}
                            header={d.total ? `${dayLabel(d.day)} · ${t("dayTotal", { amount: fmt(d.total) })}` : dayLabel(d.day)}
                        >
                            {d.items.map((s) => (
                                <Cell
                                    key={s.id}
                                    onClick={() => onSpend(s)}
                                    end={
                                        <Cell.End
                                            label={t(s.amount < 0 ? "incomeAmount" : "spendAmount", { amount: fmt(Math.abs(s.amount)) })}
                                        />
                                    }
                                >
                                    <Cell.Text title={s.title} description={describe(s)} />
                                </Cell>
                            ))}
                        </SectionList.Item>
                    ))}
                    <SectionList.Item>
                        <Cell onClick={onPrevious}>
                            <Cell.Text title={t("previousHalves")} type="Accent" />
                        </Cell>
                    </SectionList.Item>
                </SectionList>
            )}
        </div>
    )
}

History.propTypes = {
    data: PropTypes.object.isRequired,
    funds: PropTypes.array.isRequired,
    onSpend: PropTypes.func,
    onPrevious: PropTypes.func,
}
