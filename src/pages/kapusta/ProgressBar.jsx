import PropTypes from "prop-types"
import cx from "clsx"

import * as styles from "./Kapusta.module.scss"

// Полоска прогресса: заполняется через transform, не через width.
export default function ProgressBar({ value, max, minus = false, wide = false }) {
    const ratio = minus ? 1 : Math.max(0, Math.min(1, value / max))
    return (
        <span className={cx(styles.bar, wide && styles.barWide)}>
            <span
                className={cx(styles.barFill, minus && styles.barMinus)}
                style={{ transform: `scaleX(${ratio})` }}
            />
        </span>
    )
}

ProgressBar.propTypes = {
    value: PropTypes.number.isRequired,
    max: PropTypes.number.isRequired,
    minus: PropTypes.bool,
    wide: PropTypes.bool,
}
