// Клиент API Капусты (см. API-КОНТРАКТ.md). Без VITE_KAPUSTA_API работаем только локально.
const BASE = import.meta.env.VITE_KAPUSTA_API
const DEV_TOKEN = import.meta.env.VITE_KAPUSTA_DEV_TOKEN
const QUEUE_KEY = "kapusta:queue:v1"

export const apiEnabled = Boolean(BASE)

async function call(action, payload = {}) {
    const body = {
        action,
        initData: window.Telegram?.WebApp?.initData || "",
        payload,
    }
    if (DEV_TOKEN) body.devToken = DEV_TOKEN
    const res = await fetch(BASE, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body),
    })
    const json = await res.json()
    if (!json.ok) {
        const err = new Error(json.message || json.error || "api error")
        err.code = json.error
        throw err
    }
    return json.data
}

export const getState = (since) => call("getState", since ? { since } : {})

const readQueue = () => {
    try {
        return JSON.parse(localStorage.getItem(QUEUE_KEY)) ?? []
    } catch {
        return []
    }
}
const writeQueue = (q) => {
    try {
        localStorage.setItem(QUEUE_KEY, JSON.stringify(q))
    } catch {
        // хранилище недоступно — очередь живёт только до перезагрузки
    }
}

export const getQueue = readQueue

// Положить действие в очередь. Возвращает true, если действие поставлено.
export function enqueue(action, payload) {
    if (!apiEnabled) return false
    let q = readQueue()
    if (action === "saveSettings") q = q.filter((x) => x.action !== "saveSettings")
    if (action === "deleteTransaction") {
        // трату ещё не пробовали отправить: просто снимаем её из очереди.
        // Если пробовали (tried), сервер мог её записать — тогда нужно и удаление.
        const pending = q.find((x) => x.action === "addTransaction" && x.payload.id === payload.id && !x.tried)
        if (pending) {
            writeQueue(q.filter((x) => x !== pending))
            return false
        }
    }
    q.push({ qid: `${Date.now()}${Math.random().toString(36).slice(2, 6)}`, action, payload })
    writeQueue(q)
    return true
}

// Убрать из очереди ещё не отправленное действие.
export function dequeue(action, id) {
    if (!apiEnabled) return false
    const q = readQueue()
    const next = q.filter((x) => !(x.action === action && x.payload.id === id))
    writeQueue(next)
    return next.length !== q.length
}

let flushing = false
// Повтор этих ошибок не исправит: сами данные неверные.
const REJECTED = new Set(["bad_request", "unknown_action"])

// Отправляет очередь по порядку. Выбрасываем только действие с неверными данными, чтобы не залипнуть;
// при любой другой ошибке (сеть, доступ, сервер занят или упал) оно остаётся в очереди до следующей попытки.
export async function flush() {
    if (!apiEnabled || flushing) return
    flushing = true
    try {
        for (;;) {
            const q = readQueue()
            if (!q.length) return
            const item = q[0]
            if (!item.tried) writeQueue(q.map((x) => (x === item ? { ...x, tried: true } : x)))
            try {
                await call(item.action, item.payload)
            } catch (e) {
                if (!REJECTED.has(e.code)) return
                console.warn("kapusta: действие отклонено сервером", item.action, e.code)
            }
            writeQueue(readQueue().filter((x) => x.qid !== item.qid))
        }
    } finally {
        flushing = false
    }
}
