import React from 'react'
import { evoke, impulses, themes, toHex } from '../constants'
import BehaviourButton from '../BehaviourButton'
import ImpulseButton from '../ImpulseButton'
import { useDispatch, useSelector } from 'react-redux'
import {
    selectActivateGlobalKnowledge,
    selectSkipIntro,
    setBehaviour,
    toggleGlobalKnowledge,
    toggleIntro,
    selectImpulseButtonTexts
} from '../behaviourControlsSlice'

const ImpulseControls = () => {
    let intro = useSelector(selectSkipIntro)
    let globalKnowledge = useSelector(selectActivateGlobalKnowledge)
    let impulseButtonTexts = useSelector(selectImpulseButtonTexts)
    let dispatch = useDispatch()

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
        fontWeight: 'bold'
    };

    return (
        <div className="row mt-2">
            <div className="col-md-3"> {/* Themes column */}
                <h4>Themes</h4>
                <div className="form-check">
                    <input
                        className="form-check-input" type="checkbox" checked={intro} id="skipIntroCheck"
                        onClick={() => dispatch(toggleIntro())}
                    />
                    <label className="form-check-label" htmlFor="skipIntroCheck">
                        Skip Intro on theme change
                    </label>
                </div>
                <div className="form-check">
                    <input
                        className="form-check-input" type="checkbox" checked={globalKnowledge}
                        id="activateGlobalKnowledge"
                        onClick={() => dispatch(toggleGlobalKnowledge())}
                    />
                    <label className="form-check-label" htmlFor="activateGlobalKnowledge">
                        Class has common state in discussion
                    </label>
                </div>

                <select onChange={ev => dispatch(setBehaviour({
                    behaviour: ev.target.value,
                    type: "theme",
                    students: []
                }))} className="form-control">
                    <option value="">Thema auswählen</option>
                    {themes.map(b => (<option key={b} value={b}>{b}</option>))}
                </select>
            </div>

            <div className="col-md-4">
                {/* Impulses column */}
                <h4>Impulses</h4>

                <div className="d-flex">
                    <div className="btn-group-vertical my-2 flex-grow-1">
                        <div className="btn-group">
                            {/* BehaviourButton for impulses */}
                            {impulses.map((i) => (
                                <ImpulseButton key={i} impulse={i} type="impulse" />
                            ))}
                        </div>
                        <div className="btn-group">
                            {/* BehaviourButton for evoke */}
                            {evoke.map((i) => (
                                <BehaviourButton key={i} behaviour={i} type="impulse" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="ml-8"> {/* Description column */}
                <h4>Impulse Descriptions</h4>
                <div>
                    {/* Positive */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span
                                style={{
                                    ...circleStyle,
                                    border: `2px solid ${toHex.success}`,
                                    color: toHex.success
                                }}
                            >
                                +
                            </span>
                            Positive:
                        </label>
                        <input
                            type="text"
                            readOnly
                            value={getImpulseText('positive')}
                            className="form-control flex-grow-1"
                        />
                    </div>
                    {/* Neutral */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span
                                style={{
                                    ...circleStyle,
                                    border: `2px solid ${toHex.warning}`,
                                    color: toHex.warning
                                }}
                            >
                                ~
                            </span>
                            Neutral:
                        </label>
                        <input
                            type="text"
                            readOnly
                            value={getImpulseText('neutral')}
                            className="form-control flex-grow-1"
                        />
                    </div>
                    {/* Negative */}
                    <div className="mb-2 d-flex align-items-center">
                        <label className="d-flex align-items-center mb-0 mr-2">
                            <span
                                style={{
                                    ...circleStyle,
                                    border: `2px solid ${toHex.danger}`,
                                    color: toHex.danger
                                }}
                            >
                                -
                            </span>
                            Negative:
                        </label>
                        <input 
                            type="text"
                            readOnly
                            value={getImpulseText('negative')}
                            className="form-control flex-grow-1"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ImpulseControls
