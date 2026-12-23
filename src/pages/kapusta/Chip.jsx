import PropTypes from "prop-types"
import cx from "clsx"
import { GlassButton } from "@moerat/liquid-glass/react"


import * as styles from "./Kapusta.module.scss"

export default function Chip({ active, title, tag, caption, onClick }) {
    return (
        <GlassButton
            tint={active ? "rgb(from var(--tg-theme-button-color) r g b / 18%)" : undefined}
            aria-pressed={Boolean(active)}
            className={cx(styles.chip, active && styles.chipActive)}
            onClick={onClick}
        >
            <span className={styles.chipBody}>
                <span className={styles.chipTitle}>
                    {title}
                    {tag && <span className={styles.chipTag}>{tag}</span>}
                </span>
                {caption && <span className={styles.chipCaption}>{caption}</span>}
            </span>
        </GlassButton>
    )
}

Chip.propTypes = {
    active: PropTypes.bool,
    title: PropTypes.string.isRequired,
    tag: PropTypes.string,
    caption: PropTypes.string,
    onClick: PropTypes.func,
}
