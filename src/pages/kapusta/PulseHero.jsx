import PropTypes from "prop-types"
import cx from "clsx"

import Text from "../../components/Text"
import Calligraph from "../../components/Calligraph"

import { fmt, days, pulseSummary } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Главная цифра Пульса и строка под ней по состояниям IA §5.7.
export default function PulseHero({ budgets, period }) {
    const s = pulseSummary({ budgets, period })

    let caption = t("pulseCaption", period)
    let value = fmt(s.left)
    let sub = t("pulsePerDay", { amount: fmt(s.perDay), days: days(period.daysLeft) })
    let tone = null

    if (s.state === "overspent") {
        caption = t("pulseOverspentCaption")
        value = fmt(-s.left)
        sub = t("pulseOverspentSub", { payday: period.payday, days: days(period.daysLeft) })
        tone = "warn"
    } else if (s.state === "lastDay") {
        caption = t("pulseLastDayCaption")
        sub = t("pulseLastDaySub")
    } else if (s.state === "faster") {
        sub = t("pulseFaster", { amount: fmt(s.perDay), amount2: fmt(s.plannedPerDay) })
        tone = "warn"
    }

    return (
        <div className={styles.hero}>
            <div className={styles.muted}>
                <Text
                    apple={{ variant: "subheadline1", weight: "medium" }}
                    material={{ variant: "subheadline1", weight: "medium" }}
                >
                    {caption.charAt(0).toUpperCase() + caption.slice(1)}
                </Text>
            </div>
            <div className={cx(styles.heroValue, tone === "warn" && s.state === "overspent" && styles.warn)}>
                <Calligraph variant="number" simple>
                    {value}
                </Calligraph>
                <span className={styles.heroCurrency}>₸</span>
            </div>
            <div className={cx(styles.muted, tone === "warn" && styles.warn)}>
                <Text
                    apple={{ variant: "subheadline1" }}
                    material={{ variant: "subheadline2" }}
                >
                    {sub}
                </Text>
            </div>
        </div>
    )
}

PulseHero.propTypes = {
    budgets: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
}
