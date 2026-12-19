import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Cell from "../../components/Cells"
import PanelHeader from "../../components/PanelHeader"
import SectionList from "../../components/SectionList"
import { RegularButton } from "../../components/Button"

import ProgressBar from "./ProgressBar"
import { fmt } from "./money"
import { t } from "./texts"
import { isSpendable, goalStatus } from "./fundsData"

import * as styles from "./Kapusta.module.scss"

const signed = (n) => (n < 0 ? `\u2212${fmt(-n)}\u00a0₸` : `+${fmt(n)}\u00a0₸`)

// Подробности, которые убраны со списка Казны.
function detailLines(f) {
    const lines = []
    if (f.kind === "goal") {
        lines.push({ text: t("detailGoalTarget", { target: fmt(f.target), deadline: f.deadline }) })
        const s = goalStatus(f)
        if (s.state === "behind")
            lines.push({
                warn: true,
                text: t("detailBehind", {
                    amount: fmt(s.behind),
                    need: fmt(f.perMonthNeed),
                    plan: fmt(f.perMonthPlan),
                }),
            })
        if (s.state === "notStarted")
            lines.push({ text: t("goalNotStarted", { month: f.startsIn, plan: fmt(f.perMonthPlan), deadline: f.deadline }) })
    }
    if (f.kind === "cushion") lines.push({ text: t("cushionStage") })
    if (f.kind === "reserve") {
        lines.push(...(f.lines ?? []))
        return lines
    }
    if (!f.startsIn) lines.push({ text: t("detailContribution", { amount: fmt(f.contribution) }) })
    return lines
}

// Карточка фонда: баланс, взнос, «Потратить из фонда», ближайшее, история.
export default function FundDetail({ fund, onClose, onSpend }) {
    return (
        <div className={styles.sheet}>
            <PanelHeader left={<PanelHeader.CloseIcon />} onLeft={onClose}>
                {fund.name}
            </PanelHeader>

            <div className={styles.hero}>
                <div className={styles.heroValue}>
                    {fmt(fund.balance)}
                    <span className={styles.heroCurrency}>₸</span>
                </div>
                {fund.target && (
                    <div className={styles.detailBar}>
                        <ProgressBar value={fund.balance} max={fund.target} wide />
                    </div>
                )}
                {detailLines(fund).map((line) => (
                    <div key={line.text} className={cx(styles.muted, line.warn && styles.warn)}>
                        <Text apple={{ variant: "subheadline1" }} material={{ variant: "subheadline2" }}>
                            {line.text}
                        </Text>
                    </div>
                ))}
            </div>

            {isSpendable(fund) && (
                <div className={styles.submit}>
                    <RegularButton
                        variant="filled"
                        label={t("detailSpend")}
                        isFill
                        onClick={() => onSpend(fund)}
                    />
                </div>
            )}

            <SectionList>
                {fund.events.length > 0 && (
                    <SectionList.Item header={t("detailEventsHeader")}>
                        {fund.events.map((e) => (
                            <Cell key={e.title} end={<Cell.End label={`${fmt(e.amount)}\u00a0₸`} />}>
                                <Cell.Text title={e.title} description={e.date} />
                            </Cell>
                        ))}
                    </SectionList.Item>
                )}
                <SectionList.Item header={t("detailHistoryHeader")}>
                    {fund.history.length === 0 ? (
                        <Cell>
                            <Cell.Text description={t("detailHistoryEmpty")} />
                        </Cell>
                    ) : (
                        fund.history.map((h, i) => (
                            <Cell key={`${h.date}-${i}`} end={<Cell.End label={signed(h.amount)} />}>
                                <Cell.Text title={h.title} description={h.date} />
                            </Cell>
                        ))
                    )}
                </SectionList.Item>
            </SectionList>
        </div>
    )
}

FundDetail.propTypes = {
    fund: PropTypes.object.isRequired,
    onClose: PropTypes.func.isRequired,
    onSpend: PropTypes.func.isRequired,
}
