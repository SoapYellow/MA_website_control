import React from 'react';
import { InputGroup, NumericInput, HTMLSelect, Button, Radio, RadioGroup, Icon } from '@blueprintjs/core';
import './ScenarioEvent.css';

const ScenarioEvent = ({ event, onChange, onDelete }) => {
    const { time, target, actionType, actionValue, duration } = event;

    const handleFieldChange = (field, value) => {
        onChange({ ...event, [field]: value });
    };

    const backgroundColor = actionType === 'sound' ? '#D1E8FF' : '#F4E1D2';

    return (
        <div className={`scenario-event ${actionType}`}>
            <div className={`event-background ${actionType}`}>
            </div>
            <div className="event-item">
                <Icon
                    icon="drag-handle-vertical"
                    intent='none'
                    style={{ cursor: 'move', marginRight: '5px' }}
                />
            </div>

            <div className="event-item">
                <label className="item-label">Time [sec]</label>
                <InputGroup
                    placeholder="Time"
                    value={time}
                    onChange={(e) => handleFieldChange('time', e.target.value)}
                />
            </div>
            
            <div className="event-item">
                <label className="item-label">Target</label>
                <InputGroup
                    placeholder="Target"
                    value={target}
                    onChange={(e) => handleFieldChange('target', e.target.value)}
                />
            </div>

            <div className="event-item">
                <label className="item-label">Typ</label>
                <div className="action-icons">
                    <Icon
                        icon="volume-up"
                        intent={actionType === 'sound' ? 'primary' : 'none'}
                        onClick={() => handleFieldChange('actionType', 'sound')}
                        style={{ cursor: 'pointer', marginRight: '10px' }}
                    />
                    <Icon
                        icon="film"
                        intent={actionType === 'animation' ? 'primary' : 'none'}
                        onClick={() => handleFieldChange('actionType', 'animation')}
                        style={{ cursor: 'pointer' }}
                    />
                </div>
            </div>
            <div className="event-item">
                <label className="item-label">Filename</label>
                {actionType === 'sound' ? (
                    <InputGroup
                        placeholder="Sound File"
                        value={actionValue}
                        onChange={(e) => handleFieldChange('actionValue', e.target.value)}
                    />
                ) : (
                    <InputGroup
                        placeholder="Animation Name"
                        value={actionValue}
                        onChange={(e) => handleFieldChange('actionValue', e.target.value)}
                    />
                )}
            </div>
           
            <div className="event-item">
                <label className="item-label">Duration</label>
                <InputGroup
                    placeholder="Duration"
                    value={duration}
                    onChange={(e) => handleFieldChange('duration', e.target.value)}
                />
            </div>

            <div className="event-item">
                <Button className="delete-event-button" intent="none" onClick={onDelete} icon="trash"/>
            </div>
        </div>
    );
};

export default ScenarioEvent;
