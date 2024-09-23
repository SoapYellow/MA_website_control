import React, { useState, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { statusSelector } from '../features/websocket/websocketSlice';
import Stepper from '../components/Stepper/Stepper';
import { Tooltip, Icon, Divider } from '@blueprintjs/core';
//import WebsocketStatusManager from '../components/WebsocketStatus/WebsocketStatusManager';
/* sub pages: */
import ConfigureOptions from '../features/ConfigurationContent/ConfigureOptions';
import ConfigureScenario from '../features/ConfigurationContent/ConfigureScenario';
import ConfigurePresentation from '../features/ConfigurationContent/ConfigurePresentation';
import ConfigureRoomModules from '../features/ConfigurationContent/ConfigureRoomModules';
import ConfigureDocumentation from '../features/ConfigurationContent/ConfigureDocumentation';
import '../constants/ColorCodes.css';

// available sub-pages as steps of the configuration process
const steps = [
    'Options',
    'Scenario',
    'Presentation',
    'Room Modules',
    'Documentation'
];

/**
 * Configuration page for a session with a vertical stepper that guides through the steps.
 * 
 * @param {function} onNext - Function that is called up when the configuration is completed.
 * @returns {JSX.Element} The rendered `ConfigureSessionPage` component.
 */
const ConfigureSessionPage = ({ onNext }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const status = useSelector(statusSelector);  // Retrieve the WebSocket status from Redux
    //const websocketButtonRef = useRef(null); // Used to access WebsocketStatusManager

    const tabComponents = {
        0: ConfigureOptions,
        1: ConfigureScenario,
        2: ConfigurePresentation,
        3: ConfigureRoomModules,
        4: ConfigureDocumentation
    };

    const ActiveComponent = tabComponents[currentStep];

    /**
     * Changes the current step in the stepper.
     * 
     * @param {number} stepIndex - The index of the new step.
     */
    const handleStepChange = (stepIndex) => {
        setCurrentStep(stepIndex);
    };

    // Monitors the connection status. As soon as the "connected" status is reached, `onNext` is executed.
    useEffect(() => {
        if (status === 'connected') {
            onNext();
        }
    }, [status, onNext]);  // Monitors the connection status and `onNext`.

    //// This function is called when the local button is clicked    
    //const handleConfigFinish = () => {
    //    if (websocketButtonRef.current) {
    //        websocketButtonRef.current.initiateConnection();
    //    }
    //};

    return (
        <div style={{ height: '100vh', display: 'flex', margin: '0', padding: '0' }}>
            <div style={{ width: '200px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {/* Tooltip with Info icon */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon icon="arrow-down" style={{ margin: '0 5px' }} />
                    <p>Configuration progress</p>
                    <Tooltip
                        content="The options below must be set before connecting to Unity. You can switch between the 5 points at any time by clicking on the number."
                        hoverOpenDelay={800}
                    >
                        <Icon icon="info-sign" intent="primary" style={{ margin: '0px 5px 0px 5px' }} />
                    </Tooltip>
                </div>
                <Divider style={{ backgroundColor: 'var(--gray_1)' }} />
                <Stepper
                    steps={steps}
                    currentStep={currentStep}
                    onStepChange={handleStepChange}
                    orientation='vertical'
                />
            </div>
            <Divider style={{ backgroundColor: 'var(--gray_1)' }} />
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0px' }}>
                    <p style={{ margin: 5 }}>
                        The configuration can only be carried out if there is <u>no connection to Unity</u>.
                        When you are finished with the configuration, please start Unity and then press the button:
                    </p>
                    <button onClick={onNext}>Config finished</button>
                    {/*<button onClick={handleConfigFinish}>Config finished</button>*/}
                    {/*<div style={{ display: 'none' }}>*/}
                    {/*    <WebsocketStatusButton ref={websocketButtonRef} />*/}
                    {/*</div>*/}
                </div>
                <Divider style={{ backgroundColor: 'var(--gray_1)' }} />
                <div style={{ flexGrow: 1, padding: '0px' }}>
                    {ActiveComponent && <ActiveComponent />}
                </div>
            </div>
        </div>
    );
};

export default ConfigureSessionPage;
