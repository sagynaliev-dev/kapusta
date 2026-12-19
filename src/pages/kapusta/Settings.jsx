import { useState } from "react"
import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import PanelHeader from "../../components/PanelHeader"
import SectionList from "../../components/SectionList"

import { fmt } from "./money"
import { t } from "./texts"
import { monthCheck, paymentTenge } from "./settingsData"

import * as styles from "./Kapusta.module.scss"

const comma = (n) => String(n).replace(".", ",")

// Строка с суммой: тап — сумма становится полем, Enter или уход с поля сохраняют.
function AmountRow({ title, description, value, unit, caption, editing, onEdit, onSave, decimal }) {
    const [raw, setRaw] = useState("")
    const start = () => {
        setRaw(decimal ? comma(value) : String(value))
        onEdit()
    }
    const save = () => {
        const n = Number(raw.replace(",", ".").replace(/\s/g, ""))
        onSave(Number.isFinite(n) && n > 0 ? n : value)
    }
    return (
        <Cell
            onClick={editing ? undefined : start}
            end={
                editing ? (
                    <input
                        className={styles.settingsInput}
                        inputMode={decimal ? "decimal" : "numeric"}
                        autoFocus
                        onFocus={(e) => e.currentTarget.select()}
                        value={raw}
                        onChange={(e) => setRaw(e.target.value.replace(decimal ? /[^\d,.]/g : /\D/g, "").slice(0, 9))}
                        onBlur={save}
                        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                        aria-label={title}
                    />
                ) : (
                    <div className={styles.endAmount}>
                        <Cell.End
                            label={`${decimal ? comma(value) : fmt(value)}\u00a0${unit}`}
                            caption={caption}
                        />
                    </div>
                )
            }
        >
            <Cell.Text title={title} description={description} />
        </Cell>
    )
}

AmountRow.propTypes = {
    title: PropTypes.node,
    description: PropTypes.node,
    value: PropTypes.number,
    unit: PropTypes.string,
    caption: PropTypes.node,
    editing: PropTypes.bool,
    onEdit: PropTypes.func,
    onSave: PropTypes.func,
    decimal: PropTypes.bool,
}

// Настройки (IA §5.6): доход, бюджеты половины, платежи, взносы, курс сома.
// Внизу проверка, сходится ли месяц.
export default function Settings({ settings, onChange, onSaved, onClose, onExportJson, onExportCsv }) {
    const [editing, setEditing] = useState(null)
    const check = monthCheck(settings)

    const update = (list, id) => (amount) => {
        setEditing(null)
        const prev = settings[list].find((x) => x.id === id).amount
        if (amount === prev) return
        onChange({ ...settings, [list]: settings[list].map((x) => (x.id === id ? { ...x, amount } : x)) })
        onSaved()
    }
    const row = (list, x, props) => (
        <AmountRow
            key={x.id}
            value={x.amount}
            unit="₸"
            editing={editing === `${list}:${x.id}`}
            onEdit={() => setEditing(`${list}:${x.id}`)}
            onSave={update(list, x.id)}
            {...props}
        />
    )

    const checkText =
        check.state === "ok"
            ? t("settingsCheckOk")
            : check.state === "short"
              ? t("settingsCheckShort", { amount: fmt(-check.diff) })
              : t("settingsCheckExtra", { amount: fmt(check.diff) })

    return (
        <div className={styles.sheet}>
            <PanelHeader left={<PanelHeader.CloseIcon />} onLeft={onClose}>
                {t("settingsTitle")}
            </PanelHeader>

            <SectionList>
                <SectionList.Item header={t("settingsIncomeHeader", { amount: fmt(check.income) })}>
                    {settings.income.map((x) => row("income", x, { title: t("settingsPaydayRow", { day: x.day }) }))}
                </SectionList.Item>

                <SectionList.Item header={t("settingsLifeHeader", { amount: fmt(check.life) })}>
                    {settings.budgets.map((x) => row("budgets", x, { title: x.name }))}
                </SectionList.Item>

                <SectionList.Item header={t("settingsPaymentsHeader", { amount: fmt(check.payments) })}>
                    {settings.payments.map((x) =>
                        row("payments", x, {
                            title: x.title,
                            description: t("settingsPaymentDate", { day: x.day }),
                            unit: x.currency,
                            caption:
                                x.currency === "сом"
                                    ? t("settingsSomCaption", { amount: fmt(paymentTenge(x, settings.rate)) }, { capitalize: false })
                                    : undefined,
                        })
                    )}
                </SectionList.Item>

                <SectionList.Item header={t("settingsFundsHeader", { amount: fmt(check.funds) })}>
                    {settings.funds.map((x) => row("funds", x, { title: x.name }))}
                </SectionList.Item>

                <SectionList.Item
                    header={t("settingsRateHeader")}
                    description={t("settingsRateNote")}
                >
                    <AmountRow
                        title={t("settingsRateRow")}
                        value={settings.rate}
                        unit="₸"
                        decimal
                        editing={editing === "rate"}
                        onEdit={() => setEditing("rate")}
                        onSave={(rate) => {
                            setEditing(null)
                            if (rate === settings.rate) return
                            onChange({ ...settings, rate })
                            onSaved()
                        }}
                    />
                </SectionList.Item>
            </SectionList>

            <SectionList>
                <SectionList.Item header={t("exportRow")}>
                    <Cell onClick={onExportJson}>
                        <Cell.Text title={t("exportJson")} type="Accent" />
                    </Cell>
                    <Cell onClick={onExportCsv}>
                        <Cell.Text title={t("exportCsv")} type="Accent" />
                    </Cell>
                </SectionList.Item>
            </SectionList>

            <div className={cx(styles.hint, check.state === "ok" ? styles.hint_ok : styles.hint_warn)}>
                <Text apple={{ variant: "callout" }} material={{ variant: "body" }}>
                    {checkText}
                </Text>
            </div>
        </div>
    )
}

Settings.propTypes = {
    settings: PropTypes.object.isRequired,
    onChange: PropTypes.func.isRequired,
    onSaved: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
    onExportJson: PropTypes.func,
    onExportCsv: PropTypes.func,
}
