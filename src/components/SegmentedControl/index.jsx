import { useState } from "react"
import PropTypes from "prop-types"
import {
    GlassSegmented,
    GlassSegmentedItem,
} from "@moerat/liquid-glass/react"
import { useColorScheme } from "../../hooks/useColorScheme"
import Text from "../Text"

import * as styles from "./SegmentedControl.module.scss"

/**
 * Segmented picker with an animated active indicator. Uncontrolled — tracks
 * its own index from `defaultIndex`; onChange receives the selected index.
 * @param {Array<import("react").ReactNode>} props.segments Labels, one per segment.
 * @param {number} [props.defaultIndex=0]
 * @param {(index: number) => void} [props.onChange]
 * @example
 * <SegmentedControl segments={["Day", "Week", "Month"]} onChange={setRange} />
 */
const SegmentedControl = ({
    segments,
    onChange,
    defaultIndex = 0,
    colorScheme: forceColorScheme,
    ...props
}) => {
    const [activeIndex, setActiveIndex] = useState(defaultIndex)
    const colorScheme = useColorScheme(forceColorScheme)

    const handleSegmentClick = (index) => {
        setActiveIndex(index)
        if (onChange) onChange(index)
    }

    return (
        <GlassSegmented
            kind="radio"
            value={String(activeIndex)}
            onValueChange={(value) => handleSegmentClick(Number(value))}
            className={styles.root}
            data-color-scheme={colorScheme}
            {...props}
        >
            {segments.map((segment, index) => (
                <GlassSegmentedItem
                    key={index}
                    value={String(index)}
                    className={styles.segment}
                >
                    <Text
                        apple={{
                            variant: "footnote",
                            weight: "semibold",
                        }}
                        material={{
                            variant: "subheadline2",
                            weight: "medium",
                        }}
                    >
                        {segment}
                    </Text>
                </GlassSegmentedItem>
            ))}
        </GlassSegmented>
    )
}

SegmentedControl.propTypes = {
    segments: PropTypes.array.isRequired,
    onChange: PropTypes.func,
    defaultIndex: PropTypes.number,
    colorScheme: PropTypes.string,
}
export default SegmentedControl
