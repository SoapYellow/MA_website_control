import React from 'react';
import { InputGroup, NumericInput, HTMLSelect, Button, Radio, RadioGroup, Icon } from '@blueprintjs/core';
import './ScenarioEvent.css';

const ScenarioEvent = ({ event, onChange, onDelete }) => {
    const { time, target, actionType, actionValue, duration } = event;

    const handleFieldChange = (field, value) => {
        onChange({ ...event, [field]: value });
    };

    return (
        <div className={`scenario-event ${actionType}`}>
            <div className={`event-background ${actionType}`}>
            </div>
            <div className="event-item drag">
                <Icon
                    icon="drag-handle-vertical"
                    intent='none'
                    style={{ cursor: 'move', marginRight: '5px' }}
                />
            </div>

            <div className="event-item time">
                <InputGroup
                    placeholder="Start"
                    value={time}
                    onChange={(e) => handleFieldChange('time', e.target.value)}
                />
            </div>
            
            <div className="event-item target">
                <InputGroup
                    placeholder="Target"
                    value={target}
                    onChange={(e) => handleFieldChange('target', e.target.value)}
                />
            </div>

            <div className="event-item action-type">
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
            <div className="event-item action-value">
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
           
            <div className="event-item duration">
                <InputGroup
                    placeholder="Duration"
                    value={duration}
                    onChange={(e) => handleFieldChange('duration', e.target.value)}
                />
            </div>

            <div className="event-item delete">
                <Button className="delete-event-button" intent="none" onClick={onDelete} icon="trash"/>
            </div>
        </div>
    );
};

export default ScenarioEvent;
