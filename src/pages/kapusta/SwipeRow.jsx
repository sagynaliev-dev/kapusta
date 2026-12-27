import { useEffect, useLayoutEffect, useRef } from "react"
import PropTypes from "prop-types"

import * as styles from "./Kapusta.module.scss"

const ACTION = 88 // ширина красной кнопки, px
const SLOP = 8 // до этого сдвига не решаем, свайп это или прокрутка
const FLICK = 0.4 // px/мс: быстрый взмах открывает и закрывает без оглядки на расстояние
const FLICK_MIN = 24 // короче этого взмах не считаем: палец просто дёрнулся
const FULL = 0.6 // доля ширины строки, после которой отпускание удаляет сразу

// После свайпа мышью браузер шлёт click — он не должен ни открыть запись, ни закрыть строку.
const muteClick = () => {
    const stop = (e) => {
        e.preventDefault()
        e.stopPropagation()
    }
    window.addEventListener("click", stop, { capture: true, once: true })
    setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 50)
}

// Строка со свайпом влево, как у чатов в Telegram: сдвинул — видна кнопка, дотянул дальше — удалил сразу.
// Открытой держит строку родитель (open), чтобы открыта была только одна.
export default function SwipeRow({ open, onOpenChange, onDelete, label, ariaLabel, children }) {
    const rowRef = useRef(null)
    const drag = useRef(null)
    const removing = useRef(false)

    const move = (x, animate) => {
        const row = rowRef.current
        if (!row) return
        row.classList.toggle(styles.swipeDragging, !animate)
        row.style.setProperty("--swipe-x", `${x}px`)
        row.toggleAttribute("data-shifted", x !== 0)
    }

    useLayoutEffect(() => move(open ? -ACTION : 0, true), [open])

    // Прокрутка списка закрывает строку, как в Telegram.
    useEffect(() => {
        if (!open) return undefined
        const close = () => onOpenChange(false)
        window.addEventListener("scroll", close, { capture: true, passive: true })
        return () => window.removeEventListener("scroll", close, { capture: true })
    }, [open, onOpenChange])

    const remove = async () => {
        if (removing.current) return
        removing.current = true
        const row = rowRef.current
        move(-row.offsetWidth, true)
        const collapse = row.animate([{ height: `${row.offsetHeight}px` }, { height: "0px" }], {
            duration: 200,
            delay: 120,
            easing: "ease-out",
            fill: "forwards",
        })
        await collapse.finished.catch(() => {})
        onDelete()
    }

    const onPointerDown = (e) => {
        if (removing.current || !e.isPrimary || e.button !== 0) return
        drag.current = { x: e.clientX, y: e.clientY, base: open ? -ACTION : 0, at: 0, on: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
    }

    const onPointerMove = (e) => {
        const d = drag.current
        if (!d || !e.isPrimary) return
        const dx = e.clientX - d.x
        const dy = e.clientY - d.y
        if (!d.on) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < SLOP) return
            if (Math.abs(dy) >= Math.abs(dx)) {
                drag.current = null // это прокрутка
                return
            }
            d.on = true
            d.x += Math.sign(dx) * SLOP // без рывка, но и без потери начала быстрого жеста
            rowRef.current.setPointerCapture(e.pointerId)
        }
        const dt = e.timeStamp - d.lastT
        if (dt > 0) d.v = (e.clientX - d.lastX) / dt
        d.lastX = e.clientX
        d.lastT = e.timeStamp
        d.at = Math.min(0, d.base + e.clientX - d.x)
        move(d.at, false)
    }

    const onPointerEnd = (e) => {
        const d = drag.current
        drag.current = null
        if (!d?.on) return
        muteClick()
        const cancelled = e.type === "pointercancel"
        if (!cancelled && d.at < -rowRef.current.offsetWidth * FULL) {
            remove()
            return
        }
        const v = e.timeStamp - d.lastT > 100 ? 0 : d.v // палец постоял — это уже не взмах
        const flick = Math.abs(v) > FLICK && Math.abs(d.at - d.base) > FLICK_MIN
        const next = cancelled ? open : flick ? v < 0 : d.at < -ACTION / 2
        move(next ? -ACTION : 0, true)
        if (next !== open) onOpenChange(next)
    }

    return (
        <div
            ref={rowRef}
            className={styles.swipeRow}
            data-swipe-open={open || undefined}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerEnd}
            onPointerCancel={onPointerEnd}
            onDragStart={(e) => e.preventDefault()}
        >
            <div className={styles.swipeContent}>
                {children}
            </div>
            {/* с клавиатуры и VoiceOver кнопка доступна без свайпа: фокус сам открывает строку */}
            <button
                type="button"
                className={styles.swipeDelete}
                aria-label={ariaLabel}
                onFocus={(e) => e.target.matches(":focus-visible") && onOpenChange(true)}
                onClick={remove}
            >
                {label}
            </button>
        </div>
    )
}

SwipeRow.propTypes = {
    open: PropTypes.bool.isRequired,
    onOpenChange: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    label: PropTypes.node.isRequired,
    ariaLabel: PropTypes.string,
    children: PropTypes.node,
}
