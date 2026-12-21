import { useEffect } from "react"
import { LIGHT } from "../lightTheme"
import PropTypes from "prop-types"
import WebApp from "./webApp"

const defaultColor = LIGHT.bottomBar

const BottomBar = ({ color }) => {
    useEffect(() => {
        WebApp.setBottomBarColor(color)
        return () => {
            WebApp.setBottomBarColor(defaultColor)
        }
    }, [color])

    return null
}

BottomBar.propTypes /* remove-proptypes */ = {
    color: PropTypes.string.isRequired,
}

export default BottomBar
