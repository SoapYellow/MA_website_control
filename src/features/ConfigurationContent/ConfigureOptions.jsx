import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Slider, Checkbox, RadioGroup, Radio, Divider, Switch, InputGroup } from '@blueprintjs/core';
import TeachRTooltip from "../../components/Tooltip/TeachRTooltip"
import './ConfigurationStyle.css';

import {
    setNumStudentsPreset,
    setUnrestLevelPreset,
    setIsSilentWorkPreset,
    setInterventionTypePreset,
    setVolumePreset,
    setNoiseLevelPreset,
    setLogFileNamePreset,
    setUseEventLoggingPreset,
    setEnableAllScriptsPreset,
    setDisableAllScriptsPreset,
    setUseSpeechToolsPreset,
    resetDefaults,
    selectNumStudentsPreset,
    selectUnrestLevelPreset,
    selectIsSilentWorkPreset,
    selectInterventionTypePreset,
    selectVolumePreset,
    selectNoiseLevelPreset,
    selectLogFileNamePreset,
    selectUseEventLoggingPreset,
    selectEnableAllScriptsPreset,
    selectDisableAllScriptsPreset,
    selectUseSpeechToolsPreset
} from './ConfigurationOptionsSlice';

import { setWeatherPreset, selectWeatherPreset } from '../SessionSettings/WeatherSlice'

/**
 * ConfigureOptions is a React component that renders various configuration options 
 * for managing class settings, atmosphere, event logging, and speech tools.
 *
 * It allows users to:
 * - Set the number of students.
 * - Adjust the level of unrest.
 * - Enable or disable silent work.
 * - Choose an intervention type for disruptions.
 * - Modify weather conditions.
 * - Set the noise level.
 * - Set the volume level.
 * - Configure event logging options.
 * - Enable or disable recording functionality.
 *
 * @returns {JSX.Element} - A form-like interface with configuration options for the classroom session.
 */
const ConfigureOptions = () => {
    const dispatch = useDispatch();

    // Select the values from the Redux store
    const numStudentsPreset = useSelector(selectNumStudentsPreset);
    const unrestLevelPreset = useSelector(selectUnrestLevelPreset);
    const isSilentWorkPresest = useSelector(selectIsSilentWorkPreset);
    const interventionTypePreset = useSelector(selectInterventionTypePreset);

    // Fallback for invalid values
    const safeNumStudents = Number.isFinite(numStudentsPreset) ? numStudentsPreset : 1;
    const safeUnrestLevel = Number.isFinite(unrestLevelPreset) ? unrestLevelPreset : 0;

    const weatherPreset = useSelector(selectWeatherPreset);
    const volumePreset = useSelector(selectVolumePreset);
    const noiseLevelPreset = useSelector(selectNoiseLevelPreset);
    const logFileNamePreset = useSelector(selectLogFileNamePreset);
    const eventLoggingPreset = useSelector(selectUseEventLoggingPreset);
    const enableAllScriptsPreset = useSelector(selectEnableAllScriptsPreset);
    const disableAllScriptsPreset = useSelector(selectDisableAllScriptsPreset);
    const useSpeechToolsPreset = useSelector(selectUseSpeechToolsPreset);

    const handleInterventionSwitch = (checked) => {
        dispatch(setInterventionTypePreset(checked ? 'B' : 'A'));
    };

    const handleEnableAllScriptsChange = (checked) => {
        /* ToDO rework logic*/
        dispatch(setEnableAllScriptsPreset(checked));
        dispatch(setDisableAllScriptsPreset(!checked));
    };

    //const handleSelectAllScripts = (checked) => {
    //    dispatch(setEnableAllScriptsPreset(checked));
    //    dispatch(setDisbleAllScriptsPreset(!checked));
    //}

    //const handleDeselectAllScripts = (checked) => {
    //    dispatch(setDisableAllScriptsPreset(checked));
    //    dispatch(setEnableAllScriptsPreset(!checked));
    //}

    return (
        <div className="config-options-container">
            {/* CLASS SETTINGS */}
            <h6 className="custom-heading">Class Settings</h6>
            <div className="config-section">
                <div className="label-container">
                    <label>Number of students</label>
                    <TeachRTooltip
                        content="How many students should be there?"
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
                    <label>Unruhelevel / Level of unrest</label>
                    <TeachRTooltip
                        content="How restless should the class be? @Axel"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <Slider
                        min={0}
                        max={10}
                        stepSize={1}
                        labelStepSize={2}
                        value={safeUnrestLevel}
                        onChange={(value) => dispatch(setUnrestLevelPreset(value))}
                        className="custom-slider"
                    />
                </div>
            </div>

            <div className="config-section">
                <label className="label-container">
                    <Checkbox
                        checked={isSilentWorkPresest}
                        label="Stillarbeit / Silent work"
                        onChange={(e) => dispatch(setIsSilentWorkPreset(e.target.checked))}
                        className="custom-checkbox"
                    />
                    <TeachRTooltip
                        content="What should the students do at the beginning?"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                </label>
            </div>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Disruption intervention:</label>
                    <TeachRTooltip
                        content="What type of intervention detection should be used? @Axel"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <div className="switch-with-labels">
                        <span>Option A</span>
                        <Switch
                            checked={interventionTypePreset === 'B'}
                            onChange={(e) => handleInterventionSwitch(e.target.checked)}
                            className="custom-switch"
                        />
                        <span>Option B</span>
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

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Volume:</label>
                    <div className="volume-slider">
                        <Slider
                            min={0}
                            max={10}
                            stepSize={0.05}
                            labelStepSize={10}
                            value={volumePreset}
                            onChange={(value) => dispatch(setVolumePreset(value))}
                            className="custom-slider"
                            labelRenderer={(val) => Math.round(val)}
                        />
                    </div>
                </div>
            </div>

            <Divider />

            {/* EVENT LOGGER */}
            <h6 className="custom-heading">Eventlogging</h6>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Log File Name:</label>
                    <TeachRTooltip
                        content="How should the measurement logs be named? Optional field. The date and time of the start of the measurement are always appended to prevent accidental over-saving."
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

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Event Logging option:</label>
                    <TeachRTooltip
                        content="Toggle to enable eventlogging as soon as possible"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right"
                    />
                    <Checkbox
                        checked={eventLoggingPreset}
                        label="Use Eventlogging immediately"
                        onChange={(e) => dispatch(setUseEventLoggingPreset(e.target.checked))}
                    />
                    </div>
                <p className="custom-explanation">Files will be saved in: vr-klassenzimmer\Assets\StreamingAssets\Measurements\EventLogs</p>
            </div>

            <div className="config-section">
                <div className="label-container">
                    {/*ToDo: deselect visual options! */}
                    <label className="custom-label">Script auto select:</label>
                    <TeachRTooltip
                        content="Toggle to enable or disable all available scripts when using the eventlogger"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right"
                    />
                    <div className="switch-with-labels">
                        <span>Enable All Scripts</span>
                        <Switch
                            disabled={!eventLoggingPreset}
                            checked={enableAllScriptsPreset}
                            onChange={(e) => handleEnableAllScriptsChange(e.target.checked)}
                            className="custom-switch"
                        />
                        <span>Disable All Scripts</span>
                    </div>
                </div>
            </div>

            <Divider />

            {/* SPEECH TOOLS */}
            <h6 className="custom-heading">Speechtools</h6>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Use record function:</label>
                    <TeachRTooltip
                        content="Some fancy Explanation. @Stephen"
                        icon="info-sign"
                        iconColor="var(--highlight_1)"
                        tooltipDirection="right" />
                    <Checkbox
                        checked={useSpeechToolsPreset}
                        label="Start Recording immediately"
                        onChange={(e) => dispatch(setUseSpeechToolsPreset(e.target.checked))}
                    />
                </div>
            </div>

            <Divider />
        </div>
    );
};

export default ConfigureOptions;
