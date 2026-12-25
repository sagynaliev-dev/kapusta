import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"

import Chip from "./Chip"
import { fmt } from "./money"
import { t } from "./texts"
import { iconOf } from "./icons"

import * as styles from "./Kapusta.module.scss"

const money = (n) => `${fmt(n)}\u00a0₸`

// Заголовок текстом (шаги без главной цифры).
function Lead({ title, text }) {
    return (
        <div className={styles.ritualLead}>
            <div className={styles.ritualLeadTitle}>{title}</div>
            {text && <div className={styles.ritualNote}>{text}</div>}
        </div>
    )
}

Lead.propTypes = { title: PropTypes.node, text: PropTypes.node }

// Крупная сумма, как на Пульсе: подпись сверху, пояснение снизу.
function Amount({ label, value, note, children }) {
    return (
        <div className={styles.ritualAmount}>
            <div className={styles.ritualNote}>{label}</div>
            {children ?? (
                <div className={styles.ritualValue}>
                    {fmt(value)}
                    <span className={styles.ritualCurrency}>₸</span>
                </div>
            )}
            {note && <div className={styles.ritualNote}>{note}</div>}
        </div>
    )
}

Amount.propTypes = {
    label: PropTypes.node,
    value: PropTypes.number,
    note: PropTypes.node,
    children: PropTypes.node,
}

function Rows({ header, rows, footer }) {
    return (
        <section className={styles.ritualSection}>
            {header && <h2 className={styles.ritualHeader}>{header}</h2>}
            {rows.length > 0 && (
                <div className={styles.ritualCard}>
                    {rows.map((r) => (
                        <div key={r.id} className={styles.ritualRow}>
                            {r.icon && (
                                <img
                                    src={r.icon}
                                    alt=""
                                    className={styles.budgetIcon}
                                />
                            )}
                            <div className={styles.ritualRowBody}>
                                <div className={styles.ritualRowText}>
                                    <div className={styles.ritualRowTitle}>
                                        {r.title}
                                    </div>
                                    {r.note && (
                                        <div
                                            className={cx(
                                                styles.ritualRowNote,
                                                r.warn && styles.warnText
                                            )}
                                        >
                                            {r.note}
                                        </div>
                                    )}
                                </div>
                                <div className={styles.ritualRowValue}>
                                    {r.value}
                                    {r.caption && (
                                        <div className={styles.ritualRowNote}>
                                            {r.caption}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {footer && <div className={styles.ritualFooter}>{footer}</div>}
        </section>
    )
}

Rows.propTypes = {
    header: PropTypes.string,
    rows: PropTypes.array.isRequired,
    footer: PropTypes.string,
}

// Платёж всегда в тенге; если он в сомах — сумма в сомах в подписи.
const paymentRow = (p) => ({
    id: p.id,
    title: p.title,
    icon: iconOf(p),
    value: money(p.tenge),
    note:
        p.currency === "сом"
            ? t("ritualSomNote", { date: p.date, amount: fmt(p.amount) })
            : p.date,
})

// Шаг 1. Сколько пришло. onChange — правка суммы (пока скрыта, см. EDIT_INCOME в Ritual.jsx).
export function StepIncome({ income, expected, onChange }) {
    const diff = income - expected
    return (
        <div className={styles.ritualCenter}>
            <Amount label={t("ritualExpected")} value={income}>
                {onChange && (
                    <div className={styles.amountRow}>
                        <input
                            className={styles.amountInput}
                            style={{ width: `${fmt(income).length + 0.1}ch` }}
                            inputMode="numeric"
                            value={income ? fmt(income) : ""}
                            placeholder="0"
                            onChange={(e) =>
                                onChange(
                                    e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 9)
                                )
                            }
                            aria-label={t("ritualIncomeTitle")}
                        />
                        <span className={styles.amountCurrency}>₸</span>
                    </div>
                )}
            </Amount>
            {diff !== 0 && income > 0 && (
                <div
                    className={cx(
                        styles.hint,
                        diff < 0 ? styles.hint_warn : styles.hint_ok
                    )}
                >
                    <Text
                        apple={{ variant: "callout" }}
                        material={{ variant: "body" }}
                    >
                        {diff > 0
                            ? t("ritualMore", { amount: fmt(diff) })
                            : t("ritualLess", { amount: fmt(-diff) })}
                    </Text>
                </div>
            )}
        </div>
    )
}

StepIncome.propTypes = {
    income: PropTypes.number,
    expected: PropTypes.number,
    onChange: PropTypes.func,
}

// Шаг 2. Оставить на карте сумму на жизнь половины.
export function StepLife({ budgets, life, payday }) {
    return (
        <>
            <Amount
                label={t("ritualLifeTitle")}
                value={life}
                note={t("ritualLifeText", { payday })}
            />
            <Rows
                rows={budgets.map((b) => ({
                    id: b.id,
                    title: b.name,
                    icon: iconOf(b),
                    value: money(b.plan),
                }))}
            />
        </>
    )
}

StepLife.propTypes = {
    budgets: PropTypes.array,
    life: PropTypes.number,
    payday: PropTypes.string,
}

// Шаг 3. Остаток выплаты — двумя переводами: платежи в Отложенное, взносы в Накопления.
// Если на платежи половины не хватает, остальное доложим со следующей выплаты.
export function StepReserve({
    reserve,
    toReserve,
    toSavings,
    carry,
    cushion,
    funds,
    extra,
    payday,
    payments,
}) {
    const extraById = Object.fromEntries(extra.map((e) => [e.fundId, e.amount]))
    const contributions = funds
        .filter((f) => !f.startsIn || extraById[f.id])
        .map((f) => ({
            id: f.id,
            title: f.name,
            icon: iconOf(f),
            value: money(
                (f.startsIn ? 0 : f.contribution) + (extraById[f.id] ?? 0)
            ),
            note: extraById[f.id]
                ? t("ritualExtraNote", { amount: fmt(extraById[f.id]) })
                : null,
        }))
    // Остаток прошлой половины — отдельно от планового взноса в Подушку.
    if (carry > 0)
        contributions.push({
            id: "leftover",
            title: t("ritualLeftoverRow"),
            icon: iconOf(cushion),
            value: money(carry),
            note: t("ritualLeftoverNote"),
        })
    const later = payments.reduce((s, p) => s + p.tenge, 0) - toReserve
    return (
        <>
            <Amount
                label={t("ritualReserveTitle")}
                value={reserve}
                note={t("ritualReserveText")}
            />
            <Rows
                header={t("ritualPaymentsHeader", { amount: fmt(toReserve) })}
                rows={payments.map(paymentRow)}
                footer={
                    later > 0
                        ? t("ritualTopUpLater", {
                              amount: fmt(later),
                              date: payday,
                          })
                        : undefined
                }
            />
            <Rows
                header={t("ritualFundsHeader", { amount: fmt(toSavings) })}
                rows={contributions}
            />
        </>
    )
}

StepReserve.propTypes = {
    reserve: PropTypes.number,
    toReserve: PropTypes.number,
    toSavings: PropTypes.number,
    carry: PropTypes.number,
    cushion: PropTypes.object,
    funds: PropTypes.array,
    extra: PropTypes.array,
    payday: PropTypes.string,
    payments: PropTypes.array,
}

// Шаг 4. Впереди в этой половине: хватает ли фондов.
export function StepAhead({ items, short, funds, payday }) {
    if (!items.length)
        return (
            <Lead
                title={t("ritualAheadTitle")}
                text={t("ritualAheadEmpty", { payday })}
            />
        )
    const fundById = Object.fromEntries(funds.map((f) => [f.id, f]))
    const eventRow = (e) => {
        const fund = fundById[e.fund]
        return {
            id: e.id,
            title: e.title,
            icon: iconOf(fund),
            value: money(e.amount),
            note: short[e.id]
                ? t("rowShort", { amount: fmt(short[e.id]) })
                : fund
                  ? t("rowMeta", {
                        date: e.date,
                        source: t(
                            "rowFromFund",
                            { fund: fund.gen ?? fund.name },
                            { capitalize: false }
                        ),
                    })
                  : e.date,
            warn: Boolean(short[e.id]),
        }
    }
    return (
        <>
            <Lead
                title={t("ritualAheadTitle")}
                text={t("ritualAheadText", { payday })}
            />
            <Rows
                rows={items.map((i) =>
                    i.type === "payment" ? paymentRow(i) : eventRow(i)
                )}
            />
        </>
    )
}

StepAhead.propTypes = {
    items: PropTypes.array,
    short: PropTypes.object,
    funds: PropTypes.array,
    payday: PropTypes.string,
}

// Шаг 5. Итоги прошлой половины и куда деть остаток (А10).
export function StepSummary({
    budgets,
    funds,
    prev,
    leftover,
    target,
    setTarget,
}) {
    const fund = funds.find((f) => f.kind === "permanent")
    const targets = [
        { id: "cushion", label: t("leftoverCushion") },
        ...(fund
            ? [{ id: fund.id, label: t("leftoverFund", { fund: fund.name }) }]
            : []),
        { id: "nextHalf", label: t("leftoverNextHalf") },
    ]
    return (
        <>
            <Lead
                title={t("ritualSummaryTitle")}
                text={t("ritualSummaryText", { from: prev.from, to: prev.to })}
            />
            <Rows
                rows={budgets.map((b) => {
                    const spent = prev.spent[b.id]
                    const over = spent - b.plan
                    return {
                        id: b.id,
                        title: b.name,
                        value: money(spent),
                        caption: t(
                            "fundOf",
                            { target: fmt(b.plan) },
                            { capitalize: false }
                        ),
                        note:
                            over > 0
                                ? t("ritualOver", { amount: fmt(over) })
                                : null,
                        warn: over > 0,
                    }
                })}
            />
            {leftover > 0 && (
                <>
                    <div className={styles.sheetLabel}>
                        <Text
                            apple={{ variant: "body", weight: "semibold" }}
                            material={{ variant: "body", weight: "medium" }}
                        >
                            {t("ritualLeftover", { amount: fmt(leftover) })}
                        </Text>
                    </div>
                    <div className={styles.chips}>
                        {targets.map((x) => (
                            <Chip
                                key={x.id}
                                title={x.label}
                                active={target === x.id}
                                onClick={() => setTarget(x.id)}
                            />
                        ))}
                    </div>
                </>
            )}
        </>
    )
}

StepSummary.propTypes = {
    budgets: PropTypes.array,
    funds: PropTypes.array,
    prev: PropTypes.object,
    leftover: PropTypes.number,
    target: PropTypes.string,
    setTarget: PropTypes.func,
}
