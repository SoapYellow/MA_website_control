import React from 'react'
import PropTypes from 'prop-types'
import { behaviourColors } from './constants'
import { useDispatch, useSelector } from 'react-redux'
import { selectBehaviour, selectTheme, setBehaviour } from './behaviourControlsSlice'
import { findSelectedStudents } from '../classState/studentsSlice'

/**
 * Button which changes the currently selected impulse.
 * @param {*} props 
 */
const ImpulseButton = ({ impulse, type }) => {
    const dispatch = useDispatch()

    const currentBehaviour = useSelector(selectBehaviour)
    const currentTheme = useSelector(selectTheme)
    const students = useSelector(findSelectedStudents)

    type = type || "behaviour"

    let color = behaviourColors[impulse]
    let active = impulse === (type === "theme" ? currentTheme : currentBehaviour)

    let symbol = impulse === "positive" ? "+" : impulse === "neutral" ? "~" : impulse === "negative" ? "-" : ""; /* "\u2295" "\u2298" "\u2296"*/

    const buttonStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 12px',
        fontSize: '1.2em',
        borderRadius: '4px',
        color: active ? '#fff' : color,
        background: color,
        border: `1px solid ${color}`,
        cursor: 'pointer',
        height: 'auto',
    };

    const symbolStyle = {
        fontSize: '1.8em',
        marginRight: '1px',
        marginLeft: '1px',
        marginBottom: '1px',
        marginTop: '1px',
    };

    return (
        <button
            className={`btn impulse-button btn-${color} ${active && 'active'}`}
            type="button"
            onClick={() => dispatch(setBehaviour({ impulse, type, students }))}
            style={buttonStyle}>
            <span style={symbolStyle}>{symbol}</span>
        </button>
    )
}

ImpulseButton.propTypes = {
    /** Behaviour to switch to. */
    behaviour: PropTypes.string.isRequired,

    /** Type of the behaviour. */
    type: PropTypes.string
}

export default ImpulseButton