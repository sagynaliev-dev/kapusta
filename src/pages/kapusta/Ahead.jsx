import { useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"
import SegmentedControl from "../../components/SegmentedControl"
import ModalView from "../../components/ModalView"
import useModal from "../../hooks/useModal"
import { useSnackbar } from "../../components/Snackbar"

import AheadDebts from "./AheadDebts"
import FundDetail from "./FundDetail"
import { fmt } from "./money"
import { t } from "./texts"
import { RESERVE, fundShortfalls } from "./aheadData"
import { useStore } from "./store/StoreContext"

import * as styles from "./Kapusta.module.scss"

const FILTERS = ["all", "events", "payments", "debts"]
const matches = (filter, item) =>
    filter === "all" ||
    (filter === "events" && item.type === "event") ||
    (filter === "payments" && item.type === "payment")

const halfTitle = (h) => (h.current ? t("halfCurrent", { to: h.to }) : t("halfRange", { from: h.from, to: h.to }))

// Вкладка «Впереди» (IA §5.4): что ждёт и хватит ли на это.
export default function Ahead({ funds, period, tabLabel }) {
    const snackbar = useSnackbar()
    const [filter, setFilter] = useState("all")
    const store = useStore()
    const AHEAD_FEED = store.feed
    const paid = Object.fromEntries(store.state.payments.map((p) => [p.id, true]))
    const { modals, handlers } = useModal({ reserve: false })
    const short = fundShortfalls(AHEAD_FEED, funds)
    const fundGen = Object.fromEntries(funds.map((f) => [f.id, f.gen ?? f.name]))

    const source = (item) => {
        if (item.type === "event" && item.fund) return t("rowFromFund", { fund: fundGen[item.fund] }, { capitalize: false })
        if (item.type === "payment") return t("rowFromReserve", {}, { capitalize: false })
        if (item.type === "expected") return t("rowExpected", {}, { capitalize: false })
        return null
    }

    const status = (item) => {
        if (item.unpaid && !paid[item.id]) return t("rowUnpaid")
        if (short[item.id]) return t("rowShort", { amount: fmt(short[item.id]) })
        return null
    }

    const amount = (item) => {
        const value = `${fmt(item.amount)}\u00a0${item.currency ?? "₸"}`
        return item.type === "income" || item.type === "expected" ? `+${value}` : value
    }

    const markPaid = (item) => {
        store.markPaid(item)
        snackbar.show({
            title: t("paidToast", { title: item.title }),
            type: "success",
            action: { label: t("toastUndo"), onClick: () => store.unmarkPaid(item.id) },
        })
    }

    // Отложенное: остаток минус отмеченные платежи; сколько уйдёт до выплаты.
    const current = AHEAD_FEED.find((h) => h.current)
    const upcomingItems = current.items.filter((i) => i.type === "payment" && !paid[i.id])
    const upcoming = upcomingItems.reduce((s, i) => s + i.tenge, 0)
    const reserveBalance = (store.state.reserveIn ?? 0) - store.state.payments.reduce((sum, p) => sum + p.amountKzt, 0)
    const reserveShort = Math.max(0, upcoming - reserveBalance)
    const reserveLines = [
        upcoming > 0
            ? { text: t("reserveUpcoming", { payday: period.payday, amount: fmt(upcoming) }) }
            : { text: t("reserveNoPayments", { payday: period.payday }) },
        ...(reserveShort > 0 ? [{ warn: true, text: t("reserveShort", { amount: fmt(reserveShort) }) }] : []),
    ]
    const reserveFund = {
        ...RESERVE,
        name: t("reserveName"),
        balance: reserveBalance,
        lines: reserveLines,
        events: upcomingItems.map((i) => ({ title: i.title, date: i.date, amount: i.tenge })),
    }

    const halves = AHEAD_FEED.map((h) => ({ ...h, items: h.items.filter((i) => matches(filter, i)) })).filter(
        (h) => h.items.length > 0
    )

    return (
        <div className={styles.screen}>
            <div className={styles.screenHead}>
                <Text apple={{ variant: "title1", weight: "bold" }} material={{ variant: "title1", weight: "medium" }}>
                    {tabLabel}
                </Text>
            </div>
            <button type="button" className={styles.reserve} onClick={handlers.reserve.open}>
                <Text apple={{ variant: "body", weight: "semibold" }} material={{ variant: "body", weight: "medium" }}>
                    {t("reserveTitle", { amount: fmt(reserveBalance) })}
                </Text>
                {reserveLines.map((line) => (
                    <span key={line.text} className={cx(styles.muted, line.warn && styles.warn)}>
                        <Text apple={{ variant: "footnote" }} material={{ variant: "caption2" }}>
                            {line.text}
                        </Text>
                    </span>
                ))}
            </button>
            <div className={styles.filter}>
                <SegmentedControl
                    segments={[t("filterAll"), t("filterEvents"), t("filterPayments"), t("filterDebts")]}
                    onChange={(i) => setFilter(FILTERS[i])}
                />
            </div>

            <SectionList>
                {filter !== "debts" &&
                    halves.map((h) => (
                        <SectionList.Item key={h.id} header={halfTitle(h)}>
                            {h.items.map((item) => {
                                const st = status(item)
                                const unpaid = item.unpaid && !paid[item.id]
                                const src = source(item)
                                return (
                                    <Cell
                                        key={item.id}
                                        onClick={unpaid ? () => markPaid(item) : undefined}
                                        end={
                                            <div className={cx(styles.endAmount, item.type === "expected" && styles.muted, item.type === "income" && styles.income)}>
                                                <Cell.End label={amount(item)} />
                                            </div>
                                        }
                                    >
                                        <Cell.Text
                                            title={item.title}
                                            description={
                                                <span className={styles.goalDesc}>
                                                    <span className={styles.multiline}>
                                                        {src ? t("rowMeta", { date: item.date, source: src }) : item.date}
                                                    </span>
                                                    {st && <span className={cx(styles.multiline, styles.warn)}>{st}</span>}
                                                </span>
                                            }
                                        />
                                    </Cell>
                                )
                            })}
                        </SectionList.Item>
                    ))}

                {(filter === "all" || filter === "debts") && store.state.debts.length > 0 && <AheadDebts debts={store.state.debts} />}
            </SectionList>

            <ModalView isOpen={modals.reserve} onClose={handlers.reserve.close}>
                <FundDetail fund={reserveFund} onClose={handlers.reserve.close} onSpend={handlers.reserve.close} />
            </ModalView>
        </div>
    )
}

Ahead.propTypes = {
    funds: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    tabLabel: PropTypes.string.isRequired,
}
