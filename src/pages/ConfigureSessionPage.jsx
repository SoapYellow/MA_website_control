import React, { useState } from 'react';
import Stepper from '../components/Stepper/Stepper';
import ConfigureOptions from '../features/ConfigurationContent/ConfigureOptions';
import ConfigureScenario from '../features/ConfigurationContent/ConfigureScenario';
import ConfigurePresentation from '../features/ConfigurationContent/ConfigurePresentation';
import ConfigureRoomModules from '../features/ConfigurationContent/ConfigureRoomModules';
import ConfigureDocumentation from '../features/ConfigurationContent/ConfigureDocumentation';

const steps = [
    'Options',
    'Scenario',
    'Presentation',
    'Room Modules',
    'Documentation'
];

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

    const handleStepChange = (stepIndex) => {
        setCurrentStep(stepIndex);
    };

    return (
        <div style={{ height: '100vh', display: 'flex', margin: '0', padding: '0' }}>
            <div style={{ width: '200px', height: '100%', display: 'flex', flexDirection: 'column' }}>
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
