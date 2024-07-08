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

    let symbol = impulse === "positive" ? "+" : impulse === "neutral" ? "~" : "-";
    let displaySymbol = impulse === "positive" || "neutral" || "negative";

    const circleStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        border: '1px solid #fff',
        marginRight: '5px',
        flexShrink: 0,
        fontWeight: 'bold'
    };

    const buttonStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
    };

    return (
        <button
            className={`btn btn-${color} ${active && 'active'}`}
            type='button'
            onClick={() => dispatch(setBehaviour({ impulse, type, students }))}
            style={buttonStyle}>
            {displaySymbol && <span style={circleStyle}>{symbol}</span>} {impulse}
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