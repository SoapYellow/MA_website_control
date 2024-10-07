import React from 'react';
import { RadioGroup, Radio, Slider, Switch, Tooltip, Position, Divider } from '@blueprintjs/core';
import { useDispatch, useSelector } from 'react-redux';
import { setChair, setClassroom, setFront, setOutdoor, setMessiness, setIsEnabled } from './ConfigureRoomModulesSlice';
import { ChairImages, ClassroomImages, FrontImages, OutdoorsImages } from './RoomPreviewPictures/PreviewPictures'
import './ConfigurationStyle.css';

/* ConfigureRoomModules is a React component that renders various options for room modules.
 *
 * It allows users to:
 * - Set the chair arrangement.
 * - Set a classroom.
 * - set a front layout.
 * - Set an outdoor option.
 * - Modify the classrooms messiness factor.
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

            <Divider/>

            <h6 className="custom-heading">Chair Configuration</h6>
            <div className="config-section">
                {/*<div className="label-container">*/}
                {/*<label className="custom-label">Chair Configuration:</label>*/}
                    <RadioGroup
                        className="radio-group"
                        selectedValue={selectedChair}
                        onChange={(e) => dispatch(setChair(e.target.value))}
                        disabled={!isEnabled}
                    >
                        {Object.keys(ChairImages).map((key) => (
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
                                    <div className="picture-label">{key}</div>
                                </div>
                            </Radio>
                        ))}
                    </RadioGroup>
                    {/*</div>*/}
            </div>

            <h6 className="custom-heading">Classroom Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedClassroom}
                    onChange={(e) => dispatch(setClassroom(e.target.value))}
                    disabled={!isEnabled}
                >
                    {Object.keys(ClassroomImages).map((key) => (
                        <Radio key={key} value={key} className="custom-radio" disabled={!isEnabled}>
                            <div className="radio-content">
                                {isEnabled ? (
                                    <Tooltip
                                        content={<img src={ClassroomImages[key]} alt={key} className="tooltip-image" />}
                                        position={Position.TOP}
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
                                <div className="picture-label">{key}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            <h6 className="custom-heading">Front Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedFront}
                    onChange={(e) => dispatch(setFront(e.target.value))}
                    disabled={!isEnabled}
                >
                    {Object.keys(FrontImages).map((key) => (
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
                                <div className="picture-label">{key}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            <h6 className="custom-heading">Outdoor Configuration</h6>
            <div className="config-section">
                <RadioGroup
                    className="radio-group"
                    selectedValue={selectedOutdoor}
                    onChange={(e) => dispatch(setOutdoor(e.target.value))}
                    disabled={!isEnabled}
                >
                    {Object.keys(OutdoorsImages).map((key) => (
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
                                <div className="picture-label">{key}</div>
                            </div>
                        </Radio>
                    ))}
                </RadioGroup>
            </div>

            <h6 className="custom-heading">Messiness</h6>
            <div className="config-section" style={{ maxWidth: "500px" }}>
                <Slider
                    className="custom-slider"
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
    );
};

export default ConfigureRoomModules;