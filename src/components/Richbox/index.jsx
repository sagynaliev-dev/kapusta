// Порт src/richbox.tsx из github.com/mishanaer/richbox (MIT, © 2026 mishanaer, см. LICENSE рядом).
// Изменения для Капусты: TS → JS + PropTypes. Логика и анимация без изменений.
import { useEffect, useId, useRef, useState } from "react"
import PropTypes from "prop-types"

import {
    richboxColors,
    richboxFrame,
    richboxLabels,
    richboxStates,
    richboxTransition,
    waitingOffset,
    waitingTurnDuration,
    waitingPauseDuration,
    waitingCycleDuration,
} from "./richboxMotion"

export { richboxStates }

const outline = "M50 5 C85 5 95 15 95 50 C95 85 85 95 50 95 C15 95 5 85 5 50 C5 15 15 5 50 5Z"
const inner = "M50 17 C77 17 83 23 83 50 C83 77 77 83 50 83 C23 83 17 77 17 50 C17 23 23 17 50 17Z"

export default function Richbox(props) {
    const id = useId()
    const [frame, updateFrame] = useState(() => richboxFrame(props.state))
    const current = useRef(frame)
    const setFrame = (next) => {
        current.current = next
        updateFrame(next)
    }
    const [mounted, setMounted] = useState(false)
    const [systemReduced, setSystemReduced] = useState(false)
    const reduced = props.reducedMotion ?? systemReduced

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)")
        const update = () => setSystemReduced(query.matches)
        update()
        query.addEventListener("change", update)
        setMounted(true)
        return () => query.removeEventListener("change", update)
    }, [])

    useEffect(() => {
        const state = props.state
        const instant = reduced || props.animate === false
        const speed = Math.max(0.01, props.speed ?? 1)
        if (!mounted) return
        if (instant) {
            setFrame(richboxFrame(state))
            return
        }
        const source = current.current
        const transition = richboxTransition(source, state)
        const settled = JSON.stringify(source) === JSON.stringify(richboxFrame(state))
        const start = performance.now()
        let raf = 0
        let timer
        const tick = () => {
            const elapsed = (performance.now() - start) * speed
            if (!settled && elapsed < transition.duration) {
                setFrame(transition.sample(elapsed))
                raf = requestAnimationFrame(tick)
                return
            }
            const waitingTime = elapsed - (settled ? 0 : transition.duration)
            setFrame({ ...richboxFrame(state), offset: state === "waiting" ? waitingOffset(waitingTime) : source.offset })
            if (state !== "waiting") return
            // Спим на секундных паузах, а не гоняем 60 кадров в секунду.
            const phase = Math.max(0, waitingTime - waitingPauseDuration) % waitingCycleDuration
            if (waitingTime < waitingPauseDuration || phase >= waitingTurnDuration) {
                timer = setTimeout(
                    tick,
                    (waitingTime < waitingPauseDuration ? waitingPauseDuration - waitingTime : waitingCycleDuration - phase) / speed
                )
                return
            }
            raf = requestAnimationFrame(tick)
        }
        if (!settled || state === "waiting") tick()
        return () => {
            cancelAnimationFrame(raf)
            clearTimeout(timer)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props.state, props.animate, props.speed, reduced, mounted])

    const color = () => {
        const entries = frame.colors.map((weight, i) => ({ weight, color: richboxColors[i] })).filter((item) => item.weight > 0)
        return entries.reduce((result, item, index) => {
            if (index === 0) return item.color
            const sum = entries.slice(0, index + 1).reduce((total, entry) => total + entry.weight, 0)
            return `color-mix(in srgb, ${result} ${(1 - item.weight / sum) * 100}%, ${item.color})`
        }, entries[0].color)
    }
    const wedge = () => {
        const p = Math.min(0.99999, frame.fill)
        return `M50 50 L50 -50 A100 100 0 ${p > 0.5 ? 1 : 0} 1 ${50 + 100 * Math.sin(p * Math.PI * 2)} ${50 - 100 * Math.cos(p * Math.PI * 2)} Z`
    }
    const path = (i) => `M${frame.points[i]} ${frame.points[i + 1]} L${frame.points[i + 2]} ${frame.points[i + 3]}`
    const size = props.size ?? 24

    return (
        <svg
            data-richbox=""
            viewBox="0 0 100 100"
            width={size}
            height={size}
            role={props.decorative ? undefined : "img"}
            aria-hidden={props.decorative ? true : undefined}
            aria-label={props.decorative ? undefined : (props.label ?? richboxLabels[richboxStates.indexOf(props.state)])}
            style={{
                display: "inline-block",
                verticalAlign: "middle",
                overflow: "visible",
                color: color(),
                transform: `scale(${frame.scale})`,
                transformOrigin: "center",
            }}
        >
            <defs>
                <clipPath id={id}>
                    <path d={inner} />
                </clipPath>
            </defs>
            <path
                d={outline}
                fill="none"
                stroke="currentColor"
                strokeWidth="8.5"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray={`${frame.dash} ${frame.gap}`}
                strokeDashoffset={frame.offset}
            />
            <path d={wedge()} clipPath={`url(#${id})`} fill="currentColor" opacity={frame.fill > 0 ? 1 : 0} />
            <defs>
                <mask id={`${id}-symbol`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100" style={{ maskType: "alpha" }}>
                    <path
                        d={path(0)}
                        fill="none"
                        stroke="white"
                        strokeWidth={frame.stroke}
                        strokeLinecap="round"
                        pathLength="1"
                        strokeDasharray="1"
                        strokeDashoffset={1 - frame.reveal[0]}
                        opacity={frame.reveal[0] > 0 ? 1 : 0}
                    />
                    <path
                        d={path(4)}
                        fill="none"
                        stroke="white"
                        strokeWidth={frame.stroke}
                        strokeLinecap="round"
                        pathLength="1"
                        strokeDasharray="1"
                        strokeDashoffset={1 - frame.reveal[1]}
                        opacity={frame.reveal[1] > 0 ? 1 : 0}
                    />
                </mask>
            </defs>
            <rect x="0" y="0" width="100" height="100" fill="currentColor" mask={`url(#${id}-symbol)`} />
        </svg>
    )
}

Richbox.propTypes = {
    state: PropTypes.oneOf(richboxStates).isRequired,
    size: PropTypes.number,
    label: PropTypes.string,
    decorative: PropTypes.bool,
    animate: PropTypes.bool,
    reducedMotion: PropTypes.bool,
    speed: PropTypes.number,
}
