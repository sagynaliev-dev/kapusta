import { todayISO } from "./dates"

function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }))
    const a = document.createElement("a")
    a.href = url
    a.download = name
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export const exportJson = (state) =>
    download(`kapusta-${todayISO()}.json`, JSON.stringify(state, null, 2), "application/json")

const cell = (v) => {
    const s = String(v ?? "")
    return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function exportCsv(state) {
    const cols = ["id", "date", "amountKzt", "amount", "currency", "rate", "budgetId", "fundId", "note", "covered", "deleted"]
    const rows = [cols, ...state.transactions.map((x) => cols.map((c) => x[c]))]
    download(`kapusta-transactions-${todayISO()}.csv`, "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\n"), "text/csv")
}
