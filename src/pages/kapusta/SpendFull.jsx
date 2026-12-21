import { useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import PanelHeader from "../../components/PanelHeader"
import SegmentedControl from "../../components/SegmentedControl"
import TextField from "../../components/TextField"
import Cell from "../../components/Cells"
import { RegularButton } from "../../components/Button"

import Chip from "./Chip"
import { fmt, toTenge } from "./money"
import { spendHint } from "./spendHint"
import { isSpendable } from "./fundsData"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

function SectionTitle({ children }) {
    return (
        <div className={styles.sheetLabel}>
            <Text
                apple={{ variant: "footnote", weight: "medium" }}
                material={{ variant: "subheadline2", weight: "medium" }}
                caps
            >
                {children}
            </Text>
        </div>
    )
}

SectionTitle.propTypes = { children: PropTypes.node }

// Лист «＋ Трата» (IA §5.2): сумма → на что → подсказка → записать.
// Фонды — редкий случай, спрятаны за строкой «Оплатить из накоплений».
export default function Spend({
    budgets,
    funds,
    period,
    initialSource,
    onClose,
    onRecord,
    rate: SOM_RATE,
}) {
    const [raw, setRaw] = useState("")
    const [currency, setCurrency] = useState("kzt")
    const [source, setSource] = useState(initialSource)
    const [fundsOpen, setFundsOpen] = useState(initialSource?.type === "fund")
    const [cushionOk, setCushionOk] = useState(false)
    const [comment, setComment] = useState("")

    const amount = toTenge(raw, currency, SOM_RATE)
    const hint = spendHint({ amount, source, budgets, funds, period, cushionOk })
    const needsChoice = hint.actions.length > 0
    const canSubmit = Boolean(amount && source)

    const pick = (next) => {
        setSource(next)
        setCushionOk(false)
    }

    const submit = (mode = "plain") => {
        if (!canSubmit) return
        const rawNum = Number(String(raw).replace(",", ".").replace(/\s/g, ""))
        onRecord({
            amount,
            source,
            mode,
            comment: comment.trim(),
            currency: currency === "som" ? "сом" : "₸",
            rawAmount: rawNum,
            rate: currency === "som" ? SOM_RATE : 1,
        })
    }

    const onHintAction = (id) => {
        if (id === "cushionYes") return setCushionOk(true)
        if (id === "cushionNo") return pick(null)
        return submit(id)
    }

    const isSelected = (type, id) => source?.type === type && source?.id === id

    return (
        <div className={styles.sheet}>
            <PanelHeader left={<PanelHeader.CloseIcon />} onLeft={onClose}>
                {t("sheetTitle")}
            </PanelHeader>

            <div className={styles.amountBlock}>
                <div className={styles.amountRow}>
                    <input
                        className={styles.amountInput}
                        style={{ width: `${Math.max(1, (raw ? fmt(Number(raw)) : "0").length) + 0.1}ch` }}
                        inputMode="numeric"
                        placeholder={t("amountPlaceholder")}
                        value={raw ? fmt(Number(raw)) : ""}
                        onChange={(e) =>
                            setRaw(e.target.value.replace(/\D/g, "").slice(0, 9))
                        }
                        aria-label="Сумма"
                        autoFocus
                    />
                    <span className={styles.amountCurrency}>
                        {currency === "som" ? "сом" : "₸"}
                    </span>
                </div>
                <div className={styles.muted}>
                    <Text apple={{ variant: "footnote" }} material={{ variant: "caption2" }}>
                        {currency === "som"
                            ? t("somHint", { amount: fmt(amount), rate: String(SOM_RATE).replace(".", ",") })
                            : " "}
                    </Text>
                </div>
                <div className={styles.segment}>
                    <SegmentedControl
                        segments={["₸", "сом"]}
                        onChange={(i) => setCurrency(i === 1 ? "som" : "kzt")}
                    />
                </div>
            </div>

            <SectionTitle>{t("categoryLabel")}</SectionTitle>
            <div className={styles.chips}>
                {budgets.map((b) => (
                    <Chip
                        key={b.id}
                        title={b.name}
                        caption={b.left < 0 ? `−${fmt(-b.left)}` : fmt(b.left)}
                        active={isSelected("budget", b.id)}
                        onClick={() => pick({ type: "budget", id: b.id })}
                    />
                ))}
            </div>

            <div className={styles.fundsToggle}>
                <Cell
                    onClick={() => setFundsOpen(!fundsOpen)}
                    end={
                        <span className={cx(styles.chevron, fundsOpen && styles.chevronOpen)}>
                            <Cell.Part type="Chevron" />
                        </span>
                    }
                >
                    <Cell.Text title={t("fundsRow")} description={t("fundsRowCaption")} />
                </Cell>
            </div>

            {fundsOpen && (
                <div className={cx(styles.chips, styles.fundChips)}>
                    {funds.filter(isSpendable).map((f) => (
                        <Chip
                            key={f.id}
                            title={f.name}
                            tag={f.note ? t("cushionNote") : undefined}
                            caption={fmt(f.balance)}
                            active={isSelected("fund", f.id)}
                            onClick={() => pick({ type: "fund", id: f.id })}
                        />
                    ))}
                </div>
            )}

            <div className={cx(styles.hint, styles[`hint_${hint.tone}`])}>
                <Text apple={{ variant: "callout" }} material={{ variant: "body" }}>
                    {hint.text}
                </Text>
                {needsChoice && (
                    <div className={styles.hintActions}>
                        {hint.actions.map((a) => (
                            <RegularButton
                                key={a.id}
                                variant={a.primary ? "filled" : "outlined"}
                                label={a.label}
                                onClick={() => onHintAction(a.id)}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className={styles.comment}>
                <TextField
                    label={t("commentPlaceholder")}
                    value={comment}
                    onChange={setComment}
                    onClear={() => setComment("")}
                />
            </div>

            {!needsChoice && (
                <div className={styles.submit}>
                    <RegularButton
                        variant="filled"
                        label={canSubmit ? t("btnSubmit") : t("btnSubmitDisabledHint")}
                        isFill
                        disabled={!canSubmit}
                        onClick={() => submit()}
                    />
                </div>
            )}
        </div>
    )
}

Spend.propTypes = {
    budgets: PropTypes.array.isRequired,
    funds: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    initialSource: PropTypes.object,
    onClose: PropTypes.func.isRequired,
    onRecord: PropTypes.func.isRequired,
    rate: PropTypes.number.isRequired,
}
