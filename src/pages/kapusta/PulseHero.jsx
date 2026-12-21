import PropTypes from "prop-types"
import cx from "clsx"

import Calligraph from "../../components/Calligraph"

import { fmt, days, pulseSummary } from "./money"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Главная цифра Пульса и строка под ней по состояниям IA §5.7.
// Тёмная шапка с узором (макет Figma, 21.12.2026): слева «Состояние», справа аватар.
export default function PulseHero({ budgets, period, start, end }) {
    const s = pulseSummary({ budgets, period })

    let caption = t("pulseCaption", period)
    let value = fmt(s.left)
    let sub = t("pulsePerDay", { amount: fmt(s.perDay), days: days(period.daysLeft).replace(" ", "\u00a0") })
    let tone = null

    if (s.state === "overspent") {
        caption = t("pulseOverspentCaption")
        value = fmt(-s.left)
        sub = t("pulseOverspentSub", { payday: period.payday, days: days(period.daysLeft) })
        tone = "warn"
    } else if (s.state === "lastDay") {
        caption = t("pulseLastDayCaption", period)
        sub = t("pulseLastDaySub")
    } else if (s.state === "faster") {
        sub = t("pulseFaster", { amount: fmt(s.perDay), amount2: fmt(s.plannedPerDay) })
        tone = "warn"
    }

    return (
        <div className={cx(styles.hero, tone === "warn" && styles.heroWarn)}>
            <div className={styles.heroPattern} aria-hidden />
            <div className={styles.heroBar}>
                <div>{start}</div>
                <div>{end}</div>
            </div>
            <div className={styles.heroCaption}>
                {caption.charAt(0).toUpperCase() + caption.slice(1)}
            </div>
            <div className={cx(styles.heroValue, s.state === "overspent" && styles.heroValueWarn)}>
                <Calligraph variant="number" simple>
                    {value}
                </Calligraph>
                <span className={styles.heroCurrency}>₸</span>
            </div>
            <div className={cx(styles.heroSub, tone === "warn" && styles.heroSubWarn)}>{sub}</div>
        </div>
    )
}

PulseHero.propTypes = {
    budgets: PropTypes.array.isRequired,
    period: PropTypes.object.isRequired,
    start: PropTypes.node,
    end: PropTypes.node,
}
