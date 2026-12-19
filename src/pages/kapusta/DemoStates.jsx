import PropTypes from "prop-types"

import PanelHeader from "../../components/PanelHeader"
import SectionList from "../../components/SectionList"
import Cell from "../../components/Cells"
import CheckIcon from "../../icons/28/Checkmark.svg?react"

import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Только для прототипа: переключение состояний из IA §5.7.
export default function DemoStates({ presets, activeId, onPick, onClose }) {
    return (
        <>
            <PanelHeader left={<PanelHeader.CloseIcon />} onLeft={onClose}>
                {t("demoTitle")}
            </PanelHeader>
            <SectionList>
                <SectionList.Item description={t("demoFooter")}>
                    {presets.map((p) => (
                        <Cell
                            key={p.id}
                            onClick={() => onPick(p.id)}
                            end={
                                p.id === activeId ? (
                                    <span className={styles.check}>
                                        <CheckIcon />
                                    </span>
                                ) : null
                            }
                        >
                            <Cell.Text title={t(`preset_${p.id}_title`)} description={t(`preset_${p.id}_desc`)} />
                        </Cell>
                    ))}
                </SectionList.Item>
            </SectionList>
        </>
    )
}

DemoStates.propTypes = {
    presets: PropTypes.array.isRequired,
    activeId: PropTypes.string,
    onPick: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
}
