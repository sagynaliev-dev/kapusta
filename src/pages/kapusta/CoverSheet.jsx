import PropTypes from "prop-types"

import PanelHeader from "../../components/PanelHeader"
import SectionList from "../../components/SectionList"
import Cell from "../../components/Cells"

import { iconOf } from "./icons"
import { fmt } from "./money"
import { coverOptions } from "./cover"
import { t } from "./texts"

import * as styles from "./Kapusta.module.scss"

// Из какого лимита закрыть минус. Тап по строке сразу переносит деньги, отмена — в тосте.
export default function CoverSheet({ budget, budgets, onPick, onClose }) {
    return (
        <>
            <PanelHeader left={<PanelHeader.CloseIcon />} onLeft={onClose}>
                {t("coverTitle", { amount: fmt(Math.max(0, -budget.left)) })}
            </PanelHeader>
            <div className={styles.coverList}>
                <SectionList>
                    <SectionList.Item>
                        {coverOptions(budgets, budget.id).map(
                            ({ from, amount, rest, enough }) => {
                                const icon = iconOf(from)
                                return (
                                    <Cell
                                        key={from.id}
                                        onClick={() => onPick(from, amount)}
                                        start={
                                            icon ? (
                                                <img
                                                    src={icon}
                                                    alt=""
                                                    className={
                                                        styles.budgetIcon
                                                    }
                                                />
                                            ) : null
                                        }
                                    >
                                        <Cell.Text
                                            title={
                                                <span
                                                    className={
                                                        styles.budgetTitle
                                                    }
                                                >
                                                    {from.name}
                                                </span>
                                            }
                                            description={t(
                                                enough
                                                    ? "coverRow"
                                                    : "coverRowPart",
                                                {
                                                    amount: fmt(
                                                        enough ? rest : amount
                                                    ),
                                                }
                                            )}
                                        />
                                    </Cell>
                                )
                            }
                        )}
                    </SectionList.Item>
                </SectionList>
            </div>
        </>
    )
}

CoverSheet.propTypes = {
    budget: PropTypes.object.isRequired,
    budgets: PropTypes.array.isRequired,
    onPick: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
}
