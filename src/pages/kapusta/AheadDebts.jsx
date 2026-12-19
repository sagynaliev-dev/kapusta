import PropTypes from "prop-types"

import Cell from "../../components/Cells"
import SectionList from "../../components/SectionList"

import { fmt } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

const debtDescription = (d) => {
    if (d.closeCard) return t("debtCardDesc")
    if (d.unknownTerm) return t("debtUnknownTerm")
    return t("debtPayments", { n: d.payments, amount: fmt(d.payment), currency: d.currency })
}

// Долги во «Впереди» (перенесены из Казны 20.12.2026).
export default function AheadDebts({ debts }) {
    return (
        <SectionList.Item header={t("debtsHeader")}>
            {debts.map((d) => (
                <Cell
                    key={d.id}
                    end={
                        <div className={styles.endAmount}>
                            <Cell.End
                                label={
                                    d.monthly
                                        ? t("debtMonthly", { amount: fmt(d.monthly), currency: d.currency })
                                        : t("debtLeft", { amount: fmt(d.left), currency: d.currency })
                                }
                                caption={d.monthly ? undefined : t("debtLeftCaption", {}, { capitalize: false })}
                            />
                        </div>
                    }
                >
                    <Cell.Text
                        title={d.name}
                        description={<span className={styles.multiline}>{debtDescription(d)}</span>}
                    />
                </Cell>
            ))}
        </SectionList.Item>
    )
}

AheadDebts.propTypes = { debts: PropTypes.array.isRequired }
