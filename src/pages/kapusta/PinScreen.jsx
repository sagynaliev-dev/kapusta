import { useState } from "react"
import { createPortal } from "react-dom"
import cx from "clsx"

import Tappable from "../../components/Tappable"

import { useStore } from "./store/StoreContext"
import { pinCreate, pinLogin } from "./store/api"
import { t } from "./texts"

import * as styles from "./PinScreen.module.scss"

const LENGTH = 6
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "erase"]

const errorText = ({ code, info }) => {
    if (code === "pin_wrong") return t(info?.left === 1 ? "pinWrongOne" : "pinWrong", { n: info?.left })
    if (code === "pin_locked") return t("pinLocked", { n: info?.minutes })
    if (code === "pin_weak") return t("pinWeak")
    return t("pinOffline")
}

// Код на вход поверх всего приложения. Проверяет только сервер, здесь код не хранится.
// Клавиатура своя: системную iOS без тапа по полю не откроет.
export default function PinScreen() {
    const { pin, pinPassed, pinMode } = useStore()
    const [value, setValue] = useState("")
    const [first, setFirst] = useState("")
    const [error, setError] = useState("")
    const [busy, setBusy] = useState(false)
    if (pin === "ok") return null

    const setup = pin === "setup"
    const title = !setup ? "pinEnterTitle" : first ? "pinRepeatTitle" : "pinSetupTitle"

    const submit = async (code) => {
        if (setup && !first) {
            setFirst(code)
            setValue("")
            return
        }
        if (setup && code !== first) {
            setFirst("")
            setValue("")
            setError(t("pinMismatch"))
            return
        }
        setBusy(true)
        try {
            await (setup ? pinCreate(code) : pinLogin(code))
            pinPassed()
        } catch (e) {
            // код уже придумали или сбросили в другом месте — показываем нужный экран
            if (e.code === "pin_exists") pinMode("enter")
            else if (e.code === "pin_missing") pinMode("setup")
            else setError(errorText(e))
        }
        setFirst("")
        setValue("")
        setBusy(false)
    }

    const press = (key) => {
        if (busy) return
        setError("")
        if (key === "erase") {
            setValue(value.slice(0, -1))
            return
        }
        const next = value + key
        setValue(next)
        if (next.length === LENGTH) submit(next)
    }

    return createPortal(
        <div className={styles.root} role="dialog" aria-modal="true" aria-label={t(title)}>
            <div className={styles.head}>
                <h1 className={styles.title}>{t(title)}</h1>
                <div className={cx(styles.dots, busy && styles.busy)} role="status" aria-label={`${value.length} / ${LENGTH}`}>
                    {Array.from({ length: LENGTH }, (_, i) => (
                        <span key={i} className={cx(styles.dot, i < value.length && styles.filled)} />
                    ))}
                </div>
                <p className={cx(styles.hint, error && styles.error)} role={error ? "alert" : undefined}>
                    {error || (setup && !first ? t("pinSetupHint") : "")}
                </p>
            </div>
            <div className={styles.keys}>
                {KEYS.map((key) =>
                    key === "" ? (
                        <span key="blank" />
                    ) : (
                        <Tappable
                            key={key}
                            as="button"
                            type="button"
                            className={cx(styles.key, key === "erase" && styles.erase)}
                            aria-label={key === "erase" ? t("pinErase") : key}
                            onClick={() => press(key)}
                        >
                            {key === "erase" ? "⌫" : key}
                        </Tappable>
                    )
                )}
            </div>
        </div>,
        document.body
    )
}
