import React, { useEffect } from 'react';
import { RadioGroup, Radio, Slider, Switch, Tooltip, Position, Divider } from '@blueprintjs/core';
import { useDispatch, useSelector } from 'react-redux';
import { setWeather, selectWeather } from '../SessionSettings/WeatherSlice'
import { setNumStudents, selectNumStudents } from './ConfigurationOptionsSlice';
import { setChair, setClassroom, setFront, setOutdoor, setMessiness, setIsEnabled } from './ConfigureRoomModulesSlice';
import {
    ChairLabels, ClassroomLabels, FrontLabels, OutdoorsLabels,
    ChairImages, ClassroomImages, FrontImages, OutdoorsImages
} from './RoomPreviewPictures/PreviewPictures'
import './ConfigurationStyle.css';

/* Mappings */
const roomToChairOptions = {
    DefaultClassroom: ['Horseshoe', 'FrontalLecture', 'GroupLecture', 'Fishbone'],
    LabRoom: ['FrontalLecture'],
    SimpleRoom: ['Horseshoe', 'FrontalLecture', 'GroupLecture', 'Fishbone'],
};

const roomToFrontOptions = {
    DefaultClassroom: ['WhiteboardFront', 'BigBlackboard', 'BeamerFront'],
    LabRoom: ['WhiteboardFront'],
    SimpleRoom: ['SimpleFront'],
};

/* ConfigureRoomModules is a React component that renders various options for room modules.
 *
 * It allows users to:
 * - Set the chair arrangement.
 * - Set a classroom.
 * - set a front layout.
 * - Set an outdoor option.
 * - Modify the classrooms messiness factor.
 * - Select the number of students.
 * - Choose the weather.
 * 
 * The use of RoomModules can be activated and deactivated, with “deactivated” being the default setting.
 *
 * @returns {JSX.Element} - A form-like interface with configuration options for the room modules.
 */
const ConfigureRoomModules = () => {
    const dispatch = useDispatch();
    const isEnabled = useSelector((state) => state.roomModules.isEnabled);
    const selectedChair = useSelector((state) => state.roomModules.chair);
    const selectedClassroom = useSelector((state) => state.roomModules.classroom);
    const selectedFront = useSelector((state) => state.roomModules.front);
    const selectedOutdoor = useSelector((state) => state.roomModules.outdoor);
    const messiness = useSelector((state) => state.roomModules.messiness);

    const studentsCount = useSelector((state) => state.roomModules.studentsCount);
    const numStudents = useSelector(selectNumStudents);
    const weather = useSelector(selectWeather);

    /* use of mapping */
    const availableChairOptions = roomToChairOptions[selectedClassroom] || [];
    const availableFrontOptions = roomToFrontOptions[selectedClassroom] || [];

    // useEffect to set the state for Chair and Front based on the available options,
    // autoselect first option if nothing is selected or only one option is available
    useEffect(() => {
        if (selectedClassroom !== '') {
            if (availableChairOptions.length > 0) {
                dispatch(setChair(availableChairOptions[0]));
            }
            if (availableFrontOptions.length > 0) {
                dispatch(setFront(availableFrontOptions[0]));
            }
        }
    }, [selectedClassroom, availableChairOptions, availableFrontOptions, dispatch]);
    useEffect(() => {
        if (availableChairOptions.length > 0 && selectedChair === '') {
            dispatch(setChair(availableChairOptions[0]));
        }
    }, [availableChairOptions, selectedChair, dispatch]);

    useEffect(() => {
        if (availableFrontOptions.length > 0 && selectedFront === '') {
            dispatch(setFront(availableFrontOptions[0]));
        }
    }, [availableFrontOptions, selectedFront, dispatch]);

    return (
        <div className="config-options-container">

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Use Room Modules:</label>
                    <div className="switch-with-labels">
                        <span>Disabled</span>
                        <Switch
                            checked={isEnabled}
                            onChange={(e) => dispatch(setIsEnabled(e.target.checked))}
                            className="custom-switch"
                        />
                        <span>Enabled</span>
                    </div>
                </div>
            </div>

            <Divider />

            {/* ROOM */}
            <h6 className="custom-heading">Classroom Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedClassroom}
                    onChange={(e) => dispatch(setClassroom(e.target.value))}
                    disabled={!isEnabled}
                >
                    {Object.keys(ClassroomLabels).map((key) => (
                        <Radio key={key} value={key} className="custom-radio" disabled={!isEnabled}>
                            <div className="radio-content">
                                {isEnabled ? (
                                    <Tooltip
                                        content={<img src={ClassroomImages[key]} alt={key} className="tooltip-image" />}
                                        position={Position.BOTTOM}
                                    >
                                        <img
                                            src={ClassroomImages[key]}
                                            alt={key}
                                            className={`radio-image ${!isEnabled ? 'disabled-image' : ''}`}
                                        />
                                    </Tooltip>
                                ) : (
                                    <img
                                        src={ClassroomImages[key]}
                                        alt={key}
                                        className="radio-image disabled-image"
                                    />
                                )}
                                <div className="picture-label">{ClassroomLabels[key]}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            {/* CHAIR */}
            <h6 className="custom-heading">Chair Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedChair}
                    onChange={(e) => dispatch(setChair(e.target.value))}
                    disabled={!isEnabled}
                >
                    {availableChairOptions.map((key) => (
                        <Radio key={key} value={key} className="custom-radio" disabled={!isEnabled}>
                            <div className="radio-content">
                                {isEnabled ? (
                                    <Tooltip
                                        content={<img src={ChairImages[key]} alt={key} className="tooltip-image" />}
                                        position={Position.TOP}
                                    >
                                        <img
                                            src={ChairImages[key]}
                                            alt={key}
                                            className={`radio-image ${!isEnabled ? 'disabled-image' : ''}`}
                                        />
                                    </Tooltip>
                                ) : (
                                    <img
                                        src={ChairImages[key]}
                                        alt={key}
                                        className="radio-image disabled-image"
                                    />
                                )}
                                <div className="picture-label">{ChairLabels[key]}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            {/* FRONT */}
            <h6 className="custom-heading">Front Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedFront}
                    onChange={(e) => dispatch(setFront(e.target.value))}
                    disabled={!isEnabled}
                >
                    {availableFrontOptions.map((key) => (
                        <Radio key={key} value={key} className="custom-radio" disabled={!isEnabled}>
                            <div className="radio-content">
                                {isEnabled ? (
                                    <Tooltip
                                        content={<img src={FrontImages[key]} alt={key} className="tooltip-image" />}
                                        position={Position.TOP}
                                    >
                                        <img
                                            src={FrontImages[key]}
                                            alt={key}
                                            className={`radio-image ${!isEnabled ? 'disabled-image' : ''}`}
                                        />
                                    </Tooltip>
                                ) : (
                                    <img
                                        src={FrontImages[key]}
                                        alt={key}
                                        className="radio-image disabled-image"
                                    />
                                )}
                                <div className="picture-label">{FrontLabels[key]}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            {/* OUTDOOR */}
            <h6 className="custom-heading">Outdoor Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedOutdoor}
                    onChange={(e) => dispatch(setOutdoor(e.target.value))}
                    disabled={!isEnabled}
                >
                    {Object.keys(OutdoorsLabels).map((key) => (
                        <Radio key={key} value={key} className="custom-radio" disabled={!isEnabled}>
                            <div className="radio-content">
                                {isEnabled ? (
                                    <Tooltip
                                        content={<img src={OutdoorsImages[key]} alt={key} className="tooltip-image" />}
                                        position={Position.TOP}
                                    >
                                        <img
                                            src={OutdoorsImages[key]}
                                            alt={key}
                                            className={`radio-image ${!isEnabled ? 'disabled-image' : ''}`}
                                        />
                                    </Tooltip>
                                ) : (
                                    <img
                                        src={OutdoorsImages[key]}
                                        alt={key}
                                        className="radio-image disabled-image"
                                    />
                                )}
                                <div className="picture-label">{OutdoorsLabels[key]}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            {/* MESSINESS */}
            <h6 className="custom-heading">Messiness</h6>
            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Level of messiness</label>
                    <div className="custom-slider">
                        <Slider
                            min={0}
                            max={3}
                            stepSize={1}
                            labelStepSize={1}
                            value={messiness}
                            onChange={(value) => dispatch(setMessiness(value))}
                            disabled={!isEnabled}
                            labelRenderer={(value) => {
                                const labels = ['clean', 'low', 'medium', 'high'];
                                return labels[value];
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* STUDENTS */}
            <h6 className="custom-heading">Students</h6>
            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Number of students</label>
                    <div className="custom-slider">
                        <Slider
                            min={0}
                            max={30}
                            stepSize={1}
                            labelStepSize={5}
                            value={numStudents}
                            onChange={(value) => dispatch(setNumStudents(value))}
                            disabled={!isEnabled}
                        />
                    </div>
                </div>
            </div>

            {/* WEATHER */}
            <h6 className="custom-heading">Weather</h6>

            <div className="config-section">
                <div className="label-container">
                    <label className="custom-label">Weather:</label>
                    <RadioGroup
                        onChange={(e) => dispatch(setWeather(e.target.value))}
                        disabled={!isEnabled}
                        selectedValue={weather}
                        inline={true}
                    >
                        <Radio label="Sunny" value="sunny" />
                        <Radio label="Raining" value="raining" />
                        <Radio label="Snowing" value="snowing" />
                    </RadioGroup>
                </div>
            </div>

        </div>
    );
};

export default ConfigureRoomModules;