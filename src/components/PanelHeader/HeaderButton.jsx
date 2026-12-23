import PropTypes from "prop-types"
import cx from "clsx"
import { GlassButton } from "@moerat/liquid-glass/react"

import Tappable from "../Tappable"
import Text from "../Text"
import { useSkin } from "../../hooks/DeviceProvider"

import * as styles from "./HeaderButton.module.scss"

export const HEADER_BUTTON_VARIANTS = [
    "regular",
    "secondary",
    "accent",
    "overlay",
]

// A glass action in the panel header: a text label (auto-sized pill) or an
// icon (44x44 square). Apple draws it as Liquid Glass; the CSS surface shows
// until the first glass frame and wherever WebGL is missing.
const HeaderButton = ({
    children,
    onClick,
    variant = "regular",
    surface = false,
    swap,
    swapped = false,
    ...props
}) => {
    const { isApple } = useSkin()
    const isText = typeof children === "string"
    const className = cx(
        styles.button,
        styles[variant],
        surface && styles.surface,
        isText && styles.label
    )

    const glyph = isText ? (
        <Text
            apple={{ variant: "body", weight: "medium" }}
            material={{ variant: "body", weight: "medium" }}
        >
            {children}
        </Text>
    ) : (
        children
    )

    const content = (
        <>
            <span className={styles.content}>
                {swap ? (
                    <span className={styles.swap}>
                        <span className={swapped ? styles.swapHidden : ""}>
                            {glyph}
                        </span>
                        <span className={swapped ? "" : styles.swapHidden}>
                            {swap}
                        </span>
                    </span>
                ) : (
                    glyph
                )}
            </span>
        </>
    )

    const Root = isApple ? GlassButton : Tappable
    const rootProps = isApple
        ? {
              ...(variant === "accent" && {
                  tint: "var(--tg-theme-accent-text-color)",
                  appearance: "dark",
              }),
          }
        : { as: "button" }

    return (
        <Root
            type="button"
            className={className}
            onClick={onClick}
            {...rootProps}
            {...props}
        >
            {content}
        </Root>
    )
}

HeaderButton.propTypes = {
    children: PropTypes.node,
    onClick: PropTypes.func,
    variant: PropTypes.oneOf(HEADER_BUTTON_VARIANTS),
    surface: PropTypes.bool,
    swap: PropTypes.node,
    swapped: PropTypes.bool,
}

export default HeaderButton
