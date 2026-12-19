import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import Chip from "./Chip"
import { fmt } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

const money = (n) => `${fmt(n)}\u00a0₸`

function Lead({ title, text }) {
    return (
        <div className={styles.stepLead}>
            <Text apple={{ variant: "title2", weight: "bold" }} material={{ variant: "title1", weight: "medium" }}>
                {title}
            </Text>
            {text && (
                <div className={styles.muted}>
                    <Text apple={{ variant: "subheadline1" }} material={{ variant: "subheadline2" }}>
                        {text}
                    </Text>
                </div>
            )}
        </div>
    )
}

Lead.propTypes = { title: PropTypes.node, text: PropTypes.node }

function Rows({ header, rows, footer }) {
    return (
        <SectionList>
            <SectionList.Item header={header} description={footer}>
                {rows.map((r) => (
                    <Cell
                        key={r.id}
                        end={
                            <div className={styles.endAmount}>
                                <Cell.End label={r.value} caption={r.caption} />
                            </div>
                        }
                    >
                        <Cell.Text
                            title={r.title}
                            description={r.note && <span className={cx(styles.multiline, r.warn && styles.warn)}>{r.note}</span>}
                        />
                    </Cell>
                ))}
            </SectionList.Item>
        </SectionList>
    )
}

Rows.propTypes = { header: PropTypes.string, rows: PropTypes.array.isRequired, footer: PropTypes.string }

// Шаг 1. Пришло: сумма из настроек, можно поправить.
export function StepIncome({ raw, setRaw, expected }) {
    const income = Number(raw) || 0
    const diff = income - expected
    return (
        <>
            <Lead title={t("ritualIncomeTitle")} text={t("ritualIncomeText", { amount: fmt(expected) })} />
            <div className={styles.amountBlock}>
                <div className={styles.amountRow}>
                    <input
                        className={styles.amountInput}
                        style={{ width: `${Math.max(1, (raw ? fmt(Number(raw)) : "0").length) + 0.1}ch` }}
                        inputMode="numeric"
                        value={raw ? fmt(Number(raw)) : ""}
                        placeholder="0"
                        onChange={(e) => setRaw(e.target.value.replace(/\D/g, "").slice(0, 9))}
                        aria-label={t("ritualIncomeTitle")}
                    />
                    <span className={styles.amountCurrency}>₸</span>
                </div>
            </div>
            {diff !== 0 && income > 0 && (
                <div className={cx(styles.hint, diff < 0 ? styles.hint_warn : styles.hint_ok)}>
                    <Text apple={{ variant: "callout" }} material={{ variant: "body" }}>
                        {diff > 0
                            ? t("ritualMore", { amount: fmt(diff) })
                            : t("ritualLess", { amount: fmt(-diff) })}
                    </Text>
                </div>
            )}
        </>
    )
}

StepIncome.propTypes = { raw: PropTypes.string, setRaw: PropTypes.func, expected: PropTypes.number }

// Шаг 2. Оставить на карте сумму на жизнь половины.
export function StepLife({ budgets, life, period }) {
    return (
        <>
            <Lead title={t("ritualLifeTitle", { amount: fmt(life) })} text={t("ritualLifeText", { payday: period.payday })} />
            <Rows rows={budgets.map((b) => ({ id: b.id, title: b.name, value: money(b.plan) }))} />
        </>
    )
}

StepLife.propTypes = { budgets: PropTypes.array, life: PropTypes.number, period: PropTypes.object }

// Шаг 3. Остаток выплаты — двумя переводами: платежи в Отложенное, взносы в Накопления.
// Если на платежи половины не хватает, остальное доложим со следующей выплаты.
export function StepReserve({ reserve, savings, funds, extra, nextPayday, halfPayments }) {
    const extraById = Object.fromEntries(extra.map((e) => [e.fundId, e.amount]))
    const contributions = funds
        .filter((f) => !f.startsIn || extraById[f.id])
        .map((f) => ({
            id: f.id,
            title: f.name,
            value: money((f.startsIn ? 0 : f.contribution) + (extraById[f.id] ?? 0)),
            note: extraById[f.id] ? t("ritualExtraNote", { amount: fmt(extraById[f.id]) }) : null,
        }))
    const toReserve = Math.max(0, reserve - savings)
    const payments = halfPayments.reduce((s, p) => s + p.amount, 0)
    const later = payments - toReserve
    return (
        <>
            <Lead title={t("ritualReserveTitle", { amount: fmt(reserve) })} text={t("ritualReserveText")} />
            <Rows
                header={t("ritualPaymentsHeader", { amount: fmt(toReserve) })}
                rows={halfPayments.map((p) => ({ id: p.id, title: p.title, note: p.date, value: money(p.amount) }))}
                footer={later > 0 ? t("ritualTopUpLater", { amount: fmt(later), date: nextPayday }) : undefined}
            />
            <Rows header={t("ritualFundsHeader", { amount: fmt(savings) })} rows={contributions} />
        </>
    )
}

StepReserve.propTypes = {
    halfPayments: PropTypes.array,
    reserve: PropTypes.number,
    savings: PropTypes.number,
    funds: PropTypes.array,
    extra: PropTypes.array,
    nextPayday: PropTypes.string,
}

// Шаг 4. Впереди в этой половине: хватает ли фондов.
export function StepAhead({ items, short, fundGen, period }) {
    return (
        <>
            <Lead title={t("ritualAheadTitle")} text={t("ritualAheadText", { payday: period.payday })} />
            <Rows
                rows={items.map((i) => ({
                    id: i.id,
                    title: i.title,
                    value: `${fmt(i.amount)}\u00a0${i.currency ?? "₸"}`,
                    note: short[i.id]
                        ? t("rowShort", { amount: fmt(short[i.id]) })
                        : i.fund
                          ? t("rowMeta", { date: i.date, source: t("rowFromFund", { fund: fundGen[i.fund] }, { capitalize: false }) })
                          : t("rowMeta", { date: i.date, source: t("rowFromReserve", {}, { capitalize: false }) }),
                    warn: Boolean(short[i.id]),
                }))}
            />
        </>
    )
}

StepAhead.propTypes = { items: PropTypes.array, short: PropTypes.object, fundGen: PropTypes.object, period: PropTypes.object }

// Шаг 5. Итоги прошлой половины и куда деть остаток (А10).
export function StepSummary({ budgets, prev, leftover, target, setTarget }) {
    const targets = [
        { id: "cushion", label: t("leftoverCushion") },
        { id: "impressions", label: t("leftoverFund") },
        { id: "nextHalf", label: t("leftoverNextHalf") },
    ]
    return (
        <>
            <Lead title={t("ritualSummaryTitle")} text={t("ritualSummaryText", { from: prev.from, to: prev.to })} />
            <Rows
                rows={budgets.map((b) => {
                    const spent = prev.spent[b.id]
                    const over = spent - b.plan
                    return {
                        id: b.id,
                        title: b.name,
                        value: money(spent),
                        caption: t("fundOf", { target: fmt(b.plan) }, { capitalize: false }),
                        note: over > 0 ? t("ritualOver", { amount: fmt(over) }) : null,
                        warn: over > 0,
                    }
                })}
            />
            {leftover > 0 && (
                <>
                    <div className={styles.sheetLabel}>
                        <Text apple={{ variant: "body", weight: "semibold" }} material={{ variant: "body", weight: "medium" }}>
                            {t("ritualLeftover", { amount: fmt(leftover) })}
                        </Text>
                    </div>
                    <div className={styles.chips}>
                        {targets.map((x) => (
                            <Chip key={x.id} title={x.label} active={target === x.id} onClick={() => setTarget(x.id)} />
                        ))}
                    </div>
                </>
            )}
        </>
    )
}

StepSummary.propTypes = {
    budgets: PropTypes.array,
    prev: PropTypes.object,
    leftover: PropTypes.number,
    target: PropTypes.string,
    setTarget: PropTypes.func,
}
