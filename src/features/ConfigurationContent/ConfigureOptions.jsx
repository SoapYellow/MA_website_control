import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Slider, Checkbox, RadioGroup, Radio, Divider, Switch} from '@blueprintjs/core';
import './ConfigureOptions.css';

import {
    setNumStudents,
    setUnrestLevel,
    setIsSilentWork,
    setInterventionType,
    selectNumStudents,
    selectUnrestLevel,
    selectIsSilentWork,
    selectInterventionType,
} from './ConfigurationSlice';

const ConfigureOptions = () => {
    const dispatch = useDispatch();

    // Select the values from the Redux store
    const numStudents = useSelector(selectNumStudents);
    const unrestLevel = useSelector(selectUnrestLevel);
    const isSilentWork = useSelector(selectIsSilentWork);
    const interventionType = useSelector(selectInterventionType);

    // Fallback for invalid values
    const safeNumStudents = Number.isFinite(numStudents) ? numStudents : 1;
    const safeUnrestLevel = Number.isFinite(unrestLevel) ? unrestLevel : 0;

    const handleInterventionSwitch = (checked) => {
        dispatch(setInterventionType(checked ? 'B' : 'A'));
    };

    return (
        <div className="config-options-container">
            <div className="config-section">
                <div className="label-slider-container">
                    <p style={{ fontWeight: "bold" }}>Number of students</p>
                    <Slider
                        min={0}
                        max={30}
                        stepSize={1}
                        labelStepSize={5}
                        value={safeNumStudents}
                        onChange={(value) => dispatch(setNumStudents(value))}
                        className="custom-slider"
                    />
                </div>
            </div>
            <Divider/>
            <div className="config-section">
                <div className="label-slider-container">
                    <p style={{ fontWeight: "bold" }}>Unruhelevel / Level of unrest</p>
                    <Slider
                        min={0}
                        max={10}
                        stepSize={1}
                        labelStepSize={2}
                        value={safeUnrestLevel}
                        onChange={(value) => dispatch(setUnrestLevel(value))}
                        className="custom-slider"
                    />
                </div>
            </div>
            <Divider />
            <div className="config-section">
                <div className="label-checkbox-container">
                    <Checkbox
                        checked={isSilentWork}
                        label="Stillarbeit / Silent work"                        onChange={(e) => dispatch(setIsSilentWork(e.target.checked))}
                        className="custom-checkbox"
                    />
                </div>
            </div>
            <Divider />
            <div className="config-section">
                <div className="label-switch-container">
                    <span style={{ fontWeight: "bold" }}>Stoerungsintervention / Disruption intervention</span>
                    <div className="switch-with-labels">
                        <span>Option A</span>
                        <Switch
                            checked={interventionType === 'B'}
                            onChange={(e) => handleInterventionSwitch(e.target.checked)}
                            className="custom-switch"
                        />
                        <span>Option B</span>
                    </div>
                </div>
            </div>
            <Divider />
            <div className="config-section">
                Vorschlag: Voreinstellungen fuer Einstellungen, die waehrend der Session vorgenommen werden koennen
                <p> </p>
                <p>Wetter-Voreinstellung</p>
                <p>Lautstaerke-Voreinstellung</p>
                <p>Logfile name input</p>
                <p>...</p>
            </div>
            <Divider />
        </div>
    );
};

export default ConfigureOptions;
