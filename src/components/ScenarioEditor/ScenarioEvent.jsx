import React from 'react';
import { InputGroup, NumericInput, HTMLSelect, Button, Radio, RadioGroup, Icon } from '@blueprintjs/core';
import './ScenarioEvent.css';

const ScenarioEvent = ({ event, onChange, onDelete }) => {
    const { time, target, actionType, actionValue, duration } = event;

    // Handler für Änderungen an den Feldern
    const handleFieldChange = (field, value) => {
        onChange({ ...event, [field]: value });
    };

    const backgroundColor = actionType === 'sound' ? '#D1E8FF' : '#F4E1D2';

    return (
        <div className="scenario-event" style={{ backgroundColor }}>
            <InputGroup
                placeholder="Time"
                value={time}
                onChange={(e) => handleFieldChange('time', e.target.value)}
            />
            <InputGroup
                placeholder="Target"
                value={target}
                onChange={(e) => handleFieldChange('target', e.target.value)}
            />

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

            {/*<RadioGroup*/}
            {/*    onChange={(e) => handleFieldChange('actionType', e.target.value)}*/}
            {/*    selectedValue={actionType}*/}
            {/*>*/}
            {/*    <Radio label="Sound" value="sound" />*/}
            {/*    <Radio label="Animation" value="animation" />*/}
            {/*</RadioGroup>*/}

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

            <InputGroup
                placeholder="Duration"
                value={duration}
                onChange={(e) => handleFieldChange('duration', e.target.value)}
            />
            <Button intent="danger" onClick={onDelete}>Delete</Button>
        </div>
    );
};

export default ScenarioEvent;
