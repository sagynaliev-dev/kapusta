import { createPortal } from "react-dom"
import PropTypes from "prop-types"
import { AnimatePresence } from "motion/react"
import * as m from "motion/react-m"
import cx from "clsx"

import * as styles from "./Kapusta.module.scss"

// Тот же ход, что у «Новой траты» (transition в .spendScreen).
const SLIDE = { duration: 0.35, ease: [0.32, 0.72, 0, 1] }

// Отдельный экран, который выезжает справа. Уезжая, держит последний кадр (AnimatePresence):
// данные под ним уже могли смениться — Ритуал завершён, половина новая.
export default function SlideScreen({ open, children }) {
    return createPortal(
        <AnimatePresence>
            {open && (
                <m.div
                    className={cx(styles.spendScreen, styles.slideScreen)}
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%", pointerEvents: "none" }}
                    transition={SLIDE}
                >
                    {children}
                </m.div>
            )}
        </AnimatePresence>,
        document.body
    )
}

SlideScreen.propTypes = {
    open: PropTypes.bool.isRequired,
    children: PropTypes.node,
}
