import React, { useState } from 'react';
import { evoke, impulses, themes, toHex } from '../constants'
import BehaviourButton from '../BehaviourButton'
import ImpulseButton from '../ImpulseButton'
import { useDispatch, useSelector } from 'react-redux'
import {
    selectSkipIntro,
    setBehaviour,
    toggleIntro, // TODO Move in new component
    selectImpulseButtonTexts,
    selectImpulse
} from '../behaviourControlsSlice';
import TeachRTooltip from "../../../components/Tooltip/TeachRTooltip" 

const ImpulseControls = () => {
    let intro = useSelector(selectSkipIntro)
    let impulseButtonTexts = useSelector(selectImpulseButtonTexts)
    let dispatch = useDispatch()

    const impulse = useSelector(selectImpulse);
    // save last selected impulse type (positive, neutral, negative)
    const [selectedImpulse, setSelectedImpulse] = useState(null); 

    const getImpulseText = (impulseType) => {
        console.log('impulseButtonTexts:', impulseButtonTexts);
        const impulseText = impulseButtonTexts.find(text => text.startsWith(impulseType));
        console.log('impulseText:', impulseText);
        return impulseText ? impulseText.split(':')[1] : "";
    }

    const circleStyle = {
        display: 'inline-block',
        width: '24px',
        height: '24px',
        lineHeight: '20px',
        borderRadius: '50%',
        textAlign: 'center',
        marginRight: '8px',
        flexShrink: 0,
        fontSize: '1.8em',
        fontWeight: 'bold'
    };

    const descriptionTextStyle = {
        height: 'auto',
        minHeight: '25px',
        width: '100%',
        padding: '4px',
        resize: 'none',
        overflow: 'hidden' // hide scrollbar
    };

    const calculateRows = (text, charsPerRow = 47) => {
        return Math.ceil(text.length / charsPerRow) || 1;
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'row', flex: 0 }}>
            {/*<div className="col-md-2"> */}{/* Themes column */}
            {/*    <h4>Themes</h4>*/}
            {/*    <div className="form-check">*/}
            {/*        <input*/}
            {/*            className="form-check-input" type="checkbox" checked={intro} id="skipIntroCheck"*/}
            {/*            onClick={() => dispatch(toggleIntro())}*/}
            {/*        />*/}
            {/*        <label className="form-check-label" htmlFor="skipIntroCheck">*/}
            {/*            Skip Intro on theme change*/}
            {/*        </label>*/}
            {/*    </div>*/}

            {/*    <select onChange={ev => dispatch(setBehaviour({*/}
            {/*        behaviour: ev.target.value,*/}
            {/*        type: "theme",*/}
            {/*        students: []*/}
            {/*    }))} className="form-control">*/}
            {/*        <option value="">Thema auswählen</option>*/}
            {/*        {themes.map(b => (<option key={b} value={b}>{b}</option>))}*/}
            {/*    </select>*/}
            {/*</div>*/}

            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                {/* Impulses column */}
                <h4>Impulses
                    <TeachRTooltip
                        content=
                        <div>
                            <p> TODO EXPLANATION.</p>
                            <ul>
                                <li>+</li>
                                <li>~</li>
                                <li>-</li>
                                <li>evoke</li>
                            </ul>
                            <p>ADDITIONAL INFORMATION.</p>
                        </div>
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right"
                    /></h4>
                <div className="d-flex">
                    <div className="btn-group-vertical my-2 flex-grow-1">
                        <div className="btn-group">
                            {/* ImpulseButton for impulses */}
                            {impulses.map((i) => (
                                <ImpulseButton
                                    key={i}
                                    impulse={i}
                                    type="impulse"
                                    setSelectedImpulse={setSelectedImpulse}
                                />
                            ))}
                        </div>
                        <div className="btn-group">
                            {/* BehaviourButton for evoke */}
                            {evoke.map((j) => (
                                <BehaviourButton
                                    key={j}
                                    behaviour={j}
                                    type="impulse"
                                    selectedImpulse={selectedImpulse}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="col-md-7"> {/* Description column */}
                <h4>Impulse Descriptions</h4>
                <div>
                    {/* Positive */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span style={{ ...circleStyle, border: `1px solid ${toHex.success}`, color: toHex.success }}> + </span>
                        </label>
                        <textarea
                            readOnly
                            value={getImpulseText('positive')}
                            className="form-control flex-grow-1"
                            style={descriptionTextStyle}
                            rows={calculateRows(getImpulseText('positive'))}
                        />
                    </div>
                    {/* Neutral */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span style={{ ...circleStyle, border: `1px solid ${toHex.warning}`, color: toHex.warning }}> ~ </span>
                        </label>
                        <textarea
                            readOnly
                            value={getImpulseText('neutral')}
                            className="form-control flex-grow-1"
                            style={descriptionTextStyle}
                            rows={calculateRows(getImpulseText('neutral'))}
                        />
                    </div>
                    {/* Negative */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span style={{ ...circleStyle, border: `1px solid ${toHex.danger}`, color: toHex.danger }}> - </span>
                        </label>
                        <textarea
                            readOnly
                            value={getImpulseText('negative')}
                            className="form-control flex-grow-1"
                            style={descriptionTextStyle}
                            rows={calculateRows(getImpulseText('negative'))}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ImpulseControls
