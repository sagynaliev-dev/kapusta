import { useCallback, useState } from "react"
import PropTypes from "prop-types"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import { iconOf } from "./icons"
import SwipeRow from "./SwipeRow"
import { fmt } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

const dayLabel = (day) =>
    day === "today" ? t("dayToday") : day === "yesterday" ? t("dayYesterday") : day

// Место под иконку держим и без картинки, чтобы названия стояли в одну линию.
function SpendIcon({ item }) {
    const icon = iconOf(item)
    return <span className={styles.spendIcon}>{icon && <img src={icon} alt="" />}</span>
}

SpendIcon.propTypes = { item: PropTypes.object }

// Траты текущей половины по дням, новые сверху.
export default function History({ data, funds, onSpend, onDelete, onPrevious }) {
    const [openId, setOpenId] = useState(null)
    const closeSwipe = useCallback(() => setOpenId(null), [])
    // Пока строка открыта, тап мимо кнопки «Удалить» только закрывает её, а не открывает запись.
    const swallowTap = (e) => {
        if (openId === null || e.target.closest("[data-swipe-open] > button")) return
        e.preventDefault()
        e.stopPropagation()
        closeSwipe()
    }
    const { spends, budgets, period } = data
    const budgetById = Object.fromEntries(budgets.map((b) => [b.id, b]))
    const fundById = Object.fromEntries(funds.map((f) => [f.id, f]))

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

    // Макет Figma 9163:2174: сверху категория, под ней заметка. Без заметки второй строки нет.
    const itemOf = (s) => (s.source.type === "fund" ? fundById : budgetById)[s.source.id]
    const titleOf = (s) => {
        if (s.amount < 0) return t("kindIncome")
        const name = itemOf(s)?.name ?? ""
        return s.source.type === "fund" ? t("spendFromFund", { fund: name }) : name
    }
    const describe = (s) =>
        [s.note, s.covered && t("spendCovered", { amount: fmt(s.covered) })].filter(Boolean).join(" · ") || undefined

    return (
        <div className={styles.screen} onClickCapture={swallowTap}>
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
                                <SwipeRow
                                    key={s.id}
                                    open={openId === s.id}
                                    onOpenChange={(next) => setOpenId((id) => (next ? s.id : id === s.id ? null : id))}
                                    onDelete={() => {
                                        closeSwipe()
                                        onDelete(s)
                                    }}
                                    label={t("btnDelete")}
                                    ariaLabel={`${t("btnDelete")}: ${titleOf(s)}, ${fmt(Math.abs(s.amount))} ₸`}
                                >
                                    <Cell
                                        onClick={() => onSpend(s)}
                                        start={<SpendIcon item={itemOf(s)} />}
                                        end={
                                            <Cell.End
                                                label={t(s.amount < 0 ? "incomeAmount" : "spendAmount", { amount: fmt(Math.abs(s.amount)) })}
                                            />
                                        }
                                    >
                                        <Cell.Text title={<span className={styles.budgetTitle}>{titleOf(s)}</span>} description={describe(s)} />
                                    </Cell>
                                </SwipeRow>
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
    onDelete: PropTypes.func,
    onPrevious: PropTypes.func,
}
