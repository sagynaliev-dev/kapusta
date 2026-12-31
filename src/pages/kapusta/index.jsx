import { useEffect, useRef, useState } from "react"
import cx from "clsx"

import Page from "../../components/Page"
import TabBar from "../../components/TabBar"
import ModalView from "../../components/ModalView"
import Tappable from "../../components/Tappable"
import { useSnackbar } from "../../components/Snackbar"
import useModal from "../../hooks/useModal"
import { SettingsButton, BackButton } from "../../lib/twa"
import { lockVerticalSwipes } from "../../lib/twa/verticalSwipes"

import ChartlineIcon from "../../icons/tabbar/Chartline.svg?react"
import WalletIcon from "../../icons/tabbar/Wallet.svg?react"
import ClockIcon from "../../icons/tabbar/Clock.svg?react"
import CalendarIcon from "./icons/Calendar.svg?react"

import Loading from "./Loading"
import PinScreen from "./PinScreen"
import Pulse from "./Pulse"
import History from "./History"
import Funds from "./Funds"
import FundDetail from "./FundDetail"
import Ahead from "./Ahead"
import Ritual from "./Ritual"
import SlideScreen from "./SlideScreen"
import Spend from "./Spend"
import SpendFull from "./SpendFull"
import CoverSheet from "./CoverSheet"
import DemoStates from "./DemoStates"
import Settings from "./Settings"
import { PRESETS, FREE_ID, initialFunds, initialDreams } from "./data"
import Text from "../../components/Text"
import { RegularButton } from "../../components/Button"
import { StoreProvider, useStore } from "./store/StoreContext"
import { applySpend, applyIncome, shiftSpend } from "./spendHint"
import { moveLimit } from "./cover"
import { fmt } from "./money"
import { t } from "./texts"

import avatar from "./icons/avatar.png"
import * as styles from "./Kapusta.module.scss"

const TABS = [
    { id: "pulse", label: t("tabPulse"), icon: <ChartlineIcon /> },
    { id: "history", label: t("tabHistory"), icon: <ClockIcon /> },
    { id: "funds", label: t("tabTreasury"), icon: <WalletIcon /> },
    { id: "ahead", label: t("tabAhead"), icon: <CalendarIcon /> },
]

const load = (preset) => ({
    ...preset,
    budgets: preset.budgets.map((b) => ({ ...b })),
    spends: [...preset.spends],
})

const DEMO = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("demo") === "1"

export default function Kapusta() {
    return (
        <StoreProvider>
            <KapustaApp />
            <PinScreen />
        </StoreProvider>
    )
}

function KapustaApp() {
    const snackbar = useSnackbar()
    const store = useStore()
    const { modals, handlers } = useModal({ spend: false, cover: false, demo: false, fund: false, settings: false })
    const [ritualStep, setRitualStep] = useState(0)
    const [ritualScreen, setRitualScreen] = useState(false)
    const closeRitual = () => setRitualScreen(false)
    const [openFund, setOpenFund] = useState(null)
    const [tab, setTab] = useState(0)
    // Полный экран: свайп вниз «закрыть» в Telegram съедает скролл экранов — выключаем.
    useEffect(() => lockVerticalSwipes(), [])
    const [presetId, setPresetId] = useState("now")
    // Песочница демо-состояний (?demo=1): живёт только в памяти, стор не трогает.
    const [sandbox, setSandbox] = useState(null)
    const [spendSource, setSpendSource] = useState(null)

    const data = sandbox ? sandbox.data : store.data
    const funds = sandbox ? sandbox.funds : store.funds
    const settings = store.state.settings

    const choosePreset = (id) => {
        setPresetId(id)
        setSandbox(id === "now" ? null : { data: load(PRESETS.find((p) => p.id === id)), funds: initialFunds() })
        setRitualStep(0)
        handlers.demo.close()
    }

    // «Новая трата» — отдельный экран с «Назад» Telegram. Экран смонтирован всегда (уехал вправо),
    // чтобы фокус в поле суммы ставился прямо в тапе по «+»: иначе iOS не открывает клавиатуру.
    const spendInputRef = useRef(null)
    const [spendScreen, setSpendScreen] = useState(false)
    // Закрытие убирает фокус с любого поля экрана (сумма или заметка) — иначе клавиатура остаётся.
    const closeSpend = () => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
        setSpendScreen(false)
    }
    const openSpend = (source) => {
        if (source?.type === "fund") {
            // трата из фонда — полная версия листа с выбором фонда
            setSpendSource(source)
            handlers.spend.open()
            return
        }
        spendInputRef.current?.focus({ preventScroll: true })
        setEditing(null)
        // «+» — категория последней траты этой половины; пока трат нет — «Свободно»
        const last = data.spends.find((s) => s.source.type === "budget" && s.amount > 0)
        setSpendSource(source ?? last?.source ?? { type: "budget", id: FREE_ID })
        setSpendScreen(true)
    }

    // Запись из Истории открывается на том же экране. editing не сбрасываем при закрытии, чтобы шапка не мигала.
    const [editing, setEditing] = useState(null)
    const openEdit = (spend) => {
        spendInputRef.current?.focus({ preventScroll: true })
        setEditing(spend)
        setSpendScreen(true)
    }

    const sandboxShift = (spend, amount, spends) => {
        const next = shiftSpend({ budgets: data.budgets, funds, spend, amount })
        setSandbox({ data: { ...data, budgets: next.budgets, spends }, funds: next.funds })
    }

    const saveEdit = ({ amount, comment }) => {
        const s = editing
        closeSpend()
        if (amount === Math.round(s.amount) && comment === (s.note ?? "")) return
        if (sandbox) {
            const edited = { ...s, amount, note: comment, covered: Math.min(s.covered ?? 0, Math.max(0, amount)) }
            sandboxShift(s, amount, data.spends.map((x) => (x.id === s.id ? edited : x)))
        } else {
            store.editTransaction(s.id, { amountKzt: amount, note: comment })
        }
        snackbar.show({ title: t("savedToast"), type: "success" })
    }

    const deleteEntry = (s) => {
        let undo
        if (sandbox) {
            const prev = sandbox
            sandboxShift(s, 0, data.spends.filter((x) => x.id !== s.id))
            undo = () => setSandbox(prev)
        } else {
            undo = store.removeTransaction(s.id)
        }
        snackbar.show({ title: t("deletedToast"), duration: 5000, action: { label: t("toastUndo"), onClick: undo } })
    }

    const record = ({ amount, source, mode, comment, currency, rawAmount, rate }) => {
        const next = applySpend({ budgets: data.budgets, funds, amount, source, mode })
        handlers.spend.close()
        closeSpend()

        if (sandbox) {
            const prev = sandbox
            setSandbox({
                data: {
                    ...data,
                    budgets: next.budgets,
                    spends: [
                        { id: `n${Date.now()}`, note: comment, source, amount, covered: next.covered ?? 0, day: "today" },
                        ...data.spends,
                    ],
                },
                funds: next.funds,
            })
            snackbar.show({
                title: next.toast,
                type: "success",
                duration: 5000,
                action: { label: t("toastUndo"), onClick: () => setSandbox(prev) },
            })
            return
        }

        const id = store.addTransaction({
            amountKzt: amount,
            amount: rawAmount,
            currency,
            rate,
            budgetId: source.type === "budget" ? source.id : undefined,
            fundId: source.type === "fund" ? source.id : undefined,
            note: comment,
            covered: next.covered ?? 0,
        })
        snackbar.show({
            title: next.toast,
            type: "success",
            duration: 5000,
            action: { label: t("toastUndo"), onClick: () => store.deleteTransaction(id) },
        })
    }

    // Доход — запись с минусовой суммой в «Свободно»: таблица и API те же, что у траты.
    const recordIncome = ({ amount, comment }) => {
        const next = applyIncome({ budgets: data.budgets, amount })
        const source = { type: "budget", id: FREE_ID }
        closeSpend()
        let undo
        if (sandbox) {
            const prev = sandbox
            const entry = { id: `n${Date.now()}`, note: comment, source, amount: -amount, covered: 0, day: "today" }
            setSandbox({ ...sandbox, data: { ...data, budgets: next.budgets, spends: [entry, ...data.spends] } })
            undo = () => setSandbox(prev)
        } else {
            const id = store.addTransaction({ amountKzt: -amount, amount: -amount, budgetId: FREE_ID, note: comment })
            undo = () => store.deleteTransaction(id)
        }
        snackbar.show({
            title: next.toast,
            type: "success",
            duration: 5000,
            action: { label: t("toastUndo"), onClick: undo },
        })
    }

    // Минус лимита закрываем из любого другого, где остались деньги.
    const [coverId, setCoverId] = useState(null)
    const coverBudget = data.budgets.find((b) => b.id === coverId)
    const openCover = (budget) => {
        setCoverId(budget.id)
        handlers.cover.open()
    }
    const coverFrom = (to, from, amount) => {
        handlers.cover.close()
        let undo
        if (sandbox) {
            const prev = sandbox
            setSandbox({ ...sandbox, data: { ...data, budgets: moveLimit(data.budgets, { fromId: from.id, toId: to.id, amount }) } })
            undo = () => setSandbox(prev)
        } else {
            undo = store.addCover({ budgetId: to.id, fromId: from.id, amount })
        }
        snackbar.show({
            title: t("coverToast", { amount: fmt(amount), from: from.name, to: to.name }),
            type: "success",
            duration: 5000,
            action: { label: t("toastUndo"), onClick: undo },
        })
    }

    const finishRitual = ({ extra, leftover, target, income, toReserve, toSavings }) => {
        if (sandbox) {
            const extraById = Object.fromEntries(extra.map((e) => [e.fundId, e.amount]))
            setSandbox({
                data: { ...data, ritual: false },
                funds: funds.map((f) => {
                    let balance = f.balance + (f.startsIn ? 0 : f.contribution) + (extraById[f.id] ?? 0)
                    if (target === f.id) balance += leftover
                    return { ...f, balance }
                }),
            })
        } else {
            const extraById = Object.fromEntries(extra.map((e) => [e.fundId, e.amount]))
            const contributions = funds
                .map((f) => ({
                    fundId: f.id,
                    amountKzt: (f.startsIn ? 0 : f.contribution) + (extraById[f.id] ?? 0) + (target === f.id ? leftover : 0),
                }))
                .filter((c) => c.amountKzt > 0)
            store.completeRitual({
                income,
                toReserve,
                toSavings,
                leftoverChoice: target,
                contributions,
                summary: { leftover, extra },
            })
        }
        setRitualStep(0)
        closeRitual()
        const life = store.ritual.budgets.reduce((s, b) => s + b.plan, 0)
        snackbar.show({
            title: t("ritualDoneToast", { amount: fmt(life), payday: store.ritual.nextPayday }),
            type: "success",
        })
    }

    const notYet = (what) => () =>
        snackbar.show({ title: t("notYetToast", { what }) })

    // С API до первого ответа сервера — экран загрузки, без мок-цифр.
    if (!store.ready && !store.syncError) return <Loading />
    if (!store.ready) {
        return (
            <Page mode="secondary">
                <div className={styles.screen}>
                    <div className={styles.screenHead}>
                        <Text apple={{ variant: "title1", weight: "bold" }} material={{ variant: "title1", weight: "medium" }}>
                            {t("loadErrorText")}
                        </Text>
                    </div>
                    <div className={styles.submit}>
                        <RegularButton variant="filled" label={t("loadRetry")} isFill onClick={store.retry} />
                    </div>
                </div>
            </Page>
        )
    }

    return (
        <Page mode="secondary" headerColor={TABS[tab].id === "pulse" && !spendScreen && !ritualScreen ? "1a1b1b" : undefined}>
            <SettingsButton onClick={handlers.settings.open} />
            {TABS[tab].id !== "pulse" && DEMO && (
                <div className={styles.topBar}>
                    <Tappable
                        as="button"
                        type="button"
                        className={styles.demoButton}
                        onClick={handlers.demo.open}
                    >
                        {t("demoButton")}
                    </Tappable>
                </div>
            )}

            {TABS[tab].id === "pulse" && (
                <Pulse
                    data={data}
                    onBudget={(b) => openSpend({ type: "budget", id: b.id })}
                    onRitual={() => setRitualScreen(true)}
                    ritualStep={ritualStep}
                    onCover={openCover}
                    headerStart={
                        DEMO && (
                            <Tappable as="button" type="button" className={styles.glassButton} onClick={handlers.demo.open}>
                                {t("demoButton")}
                            </Tappable>
                        )
                    }
                    headerEnd={
                        <Tappable
                            as="button"
                            type="button"
                            aria-label={t("settingsAria")}
                            className={cx(styles.glassButton, styles.avatarButton)}
                            onClick={handlers.settings.open}
                        >
                            <img src={avatar} alt="" />
                        </Tappable>
                    }
                />
            )}
            {TABS[tab].id === "history" && (
                <History
                    data={data}
                    funds={funds}
                    onSpend={openEdit}
                    onDelete={deleteEntry}
                    onPrevious={notYet(t("previousHalves"))}
                />
            )}
            {TABS[tab].id === "funds" && (
                <Funds
                    funds={funds}
                    dreams={sandbox ? initialDreams() : store.state.dreams}
                    period={data.period}
                    onOpen={(f) => {
                        setOpenFund(f.id)
                        handlers.fund.open()
                    }}
                />
            )}
            {TABS[tab].id === "ahead" && <Ahead funds={funds} period={data.period} tabLabel={TABS[tab].label} />}

            <div className={styles.dock}>
                <div className={styles.tabbarWrap}>
                    <TabBar tabs={TABS} onChange={setTab} />
                </div>
                <Tappable
                    as="button"
                    type="button"
                    aria-label={t("plusAria")}
                    className={styles.plus}
                    onClick={() => openSpend()}
                >
                    <span className={styles.plusIcon} />
                </Tappable>
            </div>

            <div className={cx(styles.spendScreen, spendScreen && styles.spendScreenOpen)} aria-hidden={!spendScreen}>
                <Spend
                    open={spendScreen}
                    inputRef={spendInputRef}
                    budgets={data.budgets}
                    funds={funds}
                    edit={editing}
                    onSave={saveEdit}
                    period={data.period}
                    initialSource={spendSource}
                    onRecord={record}
                    onIncome={recordIncome}
                />
            </div>
            {spendScreen && <BackButton onClick={closeSpend} />}

            <ModalView isOpen={modals.spend} onClose={handlers.spend.close}>
                {modals.spend && (
                    <SpendFull
                        budgets={data.budgets}
                        funds={funds}
                        period={data.period}
                        rate={settings.rate}
                        initialSource={spendSource}
                        onClose={handlers.spend.close}
                        onRecord={record}
                    />
                )}
            </ModalView>

            <ModalView isOpen={modals.cover} onClose={handlers.cover.close}>
                {modals.cover && coverBudget && (
                    <CoverSheet budget={coverBudget} budgets={data.budgets} onPick={(from, amount) => coverFrom(coverBudget, from, amount)} onClose={handlers.cover.close} />
                )}
            </ModalView>

            <ModalView isOpen={modals.fund} onClose={handlers.fund.close}>
                {openFund && (
                    <FundDetail
                        fund={funds.find((f) => f.id === openFund)}
                        onClose={handlers.fund.close}
                        onSpend={(f) => {
                            handlers.fund.close()
                            openSpend({ type: "fund", id: f.id })
                        }}
                    />
                )}
            </ModalView>

            <SlideScreen open={ritualScreen}>
                <Ritual
                    step={ritualStep}
                    setStep={setRitualStep}
                    budgets={store.ritual.budgets}
                    funds={funds}
                    ctx={store.ritual}
                    feed={store.feed}
                    onNotYet={() => {
                        closeRitual()
                        snackbar.show({ title: t("ritualDelayedToast") })
                    }}
                    onFinish={finishRitual}
                />
            </SlideScreen>
            {ritualScreen && <BackButton onClick={ritualStep > 0 ? () => setRitualStep(ritualStep - 1) : closeRitual} />}

            <ModalView isOpen={modals.settings} onClose={handlers.settings.close}>
                {modals.settings && (
                    <Settings
                        settings={settings}
                        onChange={store.saveSettings}
                        onExportJson={() => { store.exportJson(); snackbar.show({ title: t("exportDone") }) }}
                        onExportCsv={() => { store.exportCsv(); snackbar.show({ title: t("exportDone") }) }}
                        onSaved={() => snackbar.show({ title: t("settingsSavedToast"), type: "success" })}
                        onClose={handlers.settings.close}
                    />
                )}
            </ModalView>

            <ModalView isOpen={DEMO && modals.demo} onClose={handlers.demo.close}>
                <DemoStates
                    presets={PRESETS}
                    activeId={presetId}
                    onPick={choosePreset}
                    onClose={handlers.demo.close}
                />
            </ModalView>
        </Page>
    )
}
