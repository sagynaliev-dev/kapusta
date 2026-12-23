import PropTypes from "prop-types"
import cx from "clsx"

import Tappable from "../../components/Tappable"

import * as styles from "./Kapusta.module.scss"

export default function Chip({ active, title, tag, caption, onClick }) {
    return (
        <Tappable
            as="button"
            type="button"
            aria-pressed={Boolean(active)}
            className={cx(styles.chip, active && styles.chipActive)}
            onClick={onClick}
        >
            <span className={styles.chipTitle}>
                {title}
                {tag && <span className={styles.chipTag}>{tag}</span>}
            </span>
            {caption && <span className={styles.chipCaption}>{caption}</span>}
        </Tappable>
    )
}

Chip.propTypes = {
    active: PropTypes.bool,
    title: PropTypes.string.isRequired,
    tag: PropTypes.string,
    caption: PropTypes.string,
    onClick: PropTypes.func,
}
