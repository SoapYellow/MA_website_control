import React, { useState } from 'react';
import Stepper from '../components/Stepper/Stepper';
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

    return (
        <div style={{ height: '100vh', display: 'flex', margin: '0', padding: '0' }}>
            <div style={{ width: '200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <p style={{ color: 'var(--gray_2)', backgroundColor: 'var(--background)' }}>The options below must be set before connecting to Unity. You can switch between the 5 points at any time by clicking on the number.</p>
                <Stepper
                    steps={steps}
                    currentStep={currentStep}
                    onStepChange={handleStepChange}
                    orientation='vertical'
                />
            </div>
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0px', borderBottom: '1px solid #ccc' }}>
                    <p style={{ margin: 5 }}>
                        The configuration can only be carried out if there is <u>no connection to Unity</u>.
                        When you are finished with the configuration, please start Unity and then press the button:
                    </p>
                    <button onClick={onNext}>Config finished</button>
                </div>
                <div style={{ flexGrow: 1, padding: '0px' }}>
                    {ActiveComponent && <ActiveComponent />}
                </div>
            </div>
        </div>
    );
};

export default ConfigureSessionPage;
