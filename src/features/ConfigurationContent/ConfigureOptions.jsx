import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Slider, Checkbox, RadioGroup, Radio, Divider, Switch, InputGroup } from '@blueprintjs/core';
import TeachRTooltip from "../../components/Tooltip/TeachRTooltip"
import './ConfigurationStyle.css';

import {
    setNumStudentsPreset,
    setDisorderLevelPreset,
    setStartingSituationPreset,
    setInterventionControlPreset,
    setNoiseLevelPreset,
    setLogFileNamePreset,
    setEnableAllScriptsPreset,
    setUseSpeechToolsPreset,
    selectNumStudentsPreset,
    selectDisorderLevelPreset,
    selectStartingSituationPreset,
    selectInterventionControlPreset,
    selectNoiseLevelPreset,
    selectLogFileNamePreset,
    selectEnableAllScriptsPreset,
    selectUseSpeechToolsPreset
} from './ConfigurationOptionsSlice';

import { setWeatherPreset, selectWeatherPreset } from '../SessionSettings/WeatherSlice'

/**
 * ConfigureOptions is a React component that renders various configuration options 
 * for managing class settings, atmosphere, event logging, and speech tools.
 *
 * It allows users to:
 * - Set the number of students.
 * - Adjust the level of disorder.
 * - Choose the starting situation.
 * - Choose an intervention type for disruptions.
 * - Modify weather conditions.
 * - Set the noise level.
 * - Configure event logging options.
 * - Enable or disable recording functionality.
 *
 * @returns {JSX.Element} - A form-like interface with configuration options for the classroom session.
 */
const ConfigureOptions = () => {
    const dispatch = useDispatch();

    // Select the values from the Redux store
    const numStudentsPreset = useSelector(selectNumStudentsPreset);
    const disorderLevelPreset = useSelector(selectDisorderLevelPreset);
    const startingSituationPresest = useSelector(selectStartingSituationPreset);
    const interventionControlPreset = useSelector(selectInterventionControlPreset);

    // Fallback for invalid values
    const safeNumStudents = Number.isFinite(numStudentsPreset) ? numStudentsPreset : 1;
    const safeDisorderLevel = Number.isFinite(disorderLevelPreset) ? disorderLevelPreset : 0;

    const weatherPreset = useSelector(selectWeatherPreset);
    const noiseLevelPreset = useSelector(selectNoiseLevelPreset);
    const logFileNamePreset = useSelector(selectLogFileNamePreset);
    const enableAllScriptsPreset = useSelector(selectEnableAllScriptsPreset);
    const useSpeechToolsPreset = useSelector(selectUseSpeechToolsPreset);

    // helper functions to convert boolean into strings:
    const handleInterventionSwitch = (checked) => {
        dispatch(setInterventionControlPreset(checked ? 'hybrid' : 'manually'));
    };

    const handleStartingSituationSwitch = (checked) => {
        dispatch(setStartingSituationPreset(checked ? 'attentionForward' : 'seatwork'));
    };

    return (
        <div className="config-options-container">
            {/* CLASS SETTINGS */}
            <h6 className="custom-heading">Class Settings</h6>
            <div className="config-section">
                <div className="label-container">
                    <label>Number of students</label>
                    <TeachRTooltip
                        content="Amount of students in the classroom"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <Slider
                        min={0}
                        max={30}
                        stepSize={1}
                        labelStepSize={5}
                        value={safeNumStudents}
                        onChange={(value) => dispatch(setNumStudentsPreset(value))}
                        className="custom-slider"
                    />
                </div>
            </div>

            <div className="config-section">
                <div className="label-container">
                    <label>Level of disorder</label>
                    <TeachRTooltip
                        content=
                        <div>
                            <p>An increasing level represents a raising chance to missbehave on each student.</p>
                            <ul>
                                <li>0: absolute disciplin, class behaviour soleley derived by coach</li>
                                <li>1: rare automatic occurence of misbehavior</li>
                                <li>2: occasional automatic occurence of misbehavior</li>
                                <li>3: chaotic class</li>
                            </ul>
                        </div>
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <Slider
                        min={0}
                        max={3}
                        stepSize={1}
                        labelStepSize={1}
                        value={safeDisorderLevel}
                        onChange={(value) => dispatch(setDisorderLevelPreset(value))}
                        className="custom-slider"
                    />
                </div>
            </div>

            <div className="config-section">
                <label className="label-container">
                    <label className="custom-label">Starting situation:</label>
                    <div className="switch-with-labels">
                        <TeachRTooltip
                            content="Seatwork vs. attention forward"
                            icon="info-sign"
                            iconColor="var(--highlight_1)"
                            tooltipDirection="right" />
                    <span>Seatwork</span>
                    <Switch
                        checked={startingSituationPresest === 'attentionForward'}
                            onChange={(e) => handleStartingSituationSwitch(e.target.checked)}
                        className="custom-switch"/>
                    <span style={{ alignItems: "flex-start" }}>Attention forward</span>
                    </div>
                </label>
            </div>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Intervention control:</label>
                    <TeachRTooltip
                        content="Just coach can change behavior vs. proximity of teacher intervents misbehavior"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <div className="switch-with-labels">
                        <span>manually</span>
                        <Switch
                            checked={interventionControlPreset === 'hybrid'}
                            onChange={(e) => handleInterventionSwitch(e.target.checked)}
                            className="custom-switch"
                        />
                        <span>hybrid</span>
                    </div>
                </div>
            </div>

            <Divider/>

            {/* ATMOSPHERE */}
            <h6 className="custom-heading">Atmosphere</h6>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Weather:</label>
                    <RadioGroup
                        onChange={(e) => dispatch(setWeatherPreset(e.target.value))}
                        selectedValue={weatherPreset}
                        inline={true}
                    >
                        <Radio label="Sunny" value="sunny" />
                        <Radio label="Raining" value="raining" />
                        <Radio label="Snowing" value="snowing" />
                    </RadioGroup>
                </div>
            </div>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Noise Level:</label>
                    <div className="volume-slider">
                        <Slider
                            min={0}
                            max={10}
                            stepSize={0.05}
                            labelStepSize={10}
                            value={noiseLevelPreset}
                            onChange={(value) => dispatch(setNoiseLevelPreset(value))}
                            className="custom-slider"
                            labelRenderer={(val) => Math.round(val)}
                        />
                    </div>
                </div>                
            </div>

            <Divider />

            {/* EVENT LOGGER */}
            <h6 className="custom-heading">Data collection</h6>
            <p className="custom-explanation">Data can be found in: StreamingAssets/Measurements/</p>
            <div className="config-section">
                <div className="label-container">
                    {/*<label className="custom-label">Start of data collection:</label>*/}
                    <label className="custom-label">FIND A LABEL:</label>
                    <TeachRTooltip
                        content=
                            <div>
                                <p> With <u>on connection</u>, the data collection will start as early as possible and for every available script.</p>
                                <p> With <u>Manually</u> the data collection will not start automatically on connection.
                                    Instead, you will have to select the scripts you want the data to be collected from manually when unity and the website share a connection. </p>
                                <p>You can track </p>
                                <ul>
                                    <li>student behavior</li>
                                    <li>students in field of view</li>
                                    <li>students focused (eye tracking necessary)</li>
                                    <li>heartbeat (Polar H10 necessary)</li>
                                    <li>teacher movement (tracked by HMD)</li>
                                    <li>hand movement (tracked by controller position)</li>
                                    <li>nodes in theme tree</li>
                                    <li>weather</li>
                                </ul>
                                <p>You can deselect (and re-select) a script at any time.</p>
                            </div>
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right"
                    />
                    <span>Manually</span>
                    <Switch
                        checked={enableAllScriptsPreset}
                        onChange={(e) => dispatch(setEnableAllScriptsPreset(e.target.checked))}
                        className="custom-switch"
                    />
                    <span>On connection</span>
                    </div>
               
            </div>

            {/*<div className="config-section">*/}
            {/*    <div className="label-container">*/}
            {/*        <label className="custom-label">Data:</label>*/}
            {/*        <TeachRTooltip*/}
            {/*            content=*/}
            {/*            <div>*/}
            {/*                <p> With <u>on connection</u>, the data collection will start as early as possible and for every available script.</p>*/}
            {/*                <p> With <u>Manually</u> the data collection will not start automatically on connection.*/}
            {/*                    Instead, you will have to select the scripts you want the data to be collected from manually when unity and the website share a connection. </p>*/}
            {/*                <p>You can track </p>*/}
            {/*                <ul>*/}
            {/*                    <li>student behavior</li>*/}
            {/*                    <li>students in field of view</li>*/}
            {/*                    <li>students focused (eye tracking necessary)</li>*/}
            {/*                    <li>heartbeat (Polar H10 necessary)</li>*/}
            {/*                    <li>teacher movement (tracked by HMD)</li>*/}
            {/*                    <li>hand movement (tracked by controller position)</li>*/}
            {/*                    <li>nodes in theme tree</li>*/}
            {/*                    <li>weather</li>*/}
            {/*                </ul>*/}
            {/*            </div>*/}
            {/*            icon="info-sign"*/}
            {/*            iconColor="var(--highlight_1)"*/}
            {/*            tooltipDirection="right"*/}
            {/*        />*/}
            {/*        <div className="switch-with-labels">*/}
            {/*            <span>Selective</span>*/}
            {/*            <Switch*/}
            {/*                checked={enableAllScriptsPreset}*/}
            {/*                onChange={(e) => dispatch(setEnableAllScriptsPreset(e.target.checked))}*/}
            {/*                className="custom-switch"*/}
            {/*            />*/}
            {/*            <span>All</span>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>*/}

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Directory name:</label>
                    <TeachRTooltip
                        content="Directory name will be extended by date and time to prevent accidental overwriting."
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <InputGroup
                        placeholder="Enter log file name"
                        value={logFileNamePreset}
                        onChange={(e) => dispatch(setLogFileNamePreset(e.target.value))}
                    />
                </div>
            </div>

            <Divider />

            {/* SPEECH TOOLS */}
            <h6 className="custom-heading">Speechtools</h6>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Speech analysis:</label>
                    <TeachRTooltip
                        content="Collecting speech data can be started after connecting to VR or will be started immediatly with connection."
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <span>Manually</span>
                    <Switch
                        checked={useSpeechToolsPreset}
                        onChange={(e) => dispatch(setUseSpeechToolsPreset(e.target.checked))}
                        className="custom-switch"
                    />
                    <span>On connection</span>
                </div>
            </div>

            <Divider />
        </div>
    );
};

export default ConfigureOptions;
