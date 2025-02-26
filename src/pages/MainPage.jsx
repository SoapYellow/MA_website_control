import React, { useState } from 'react';
import Hotkeys from '../Hotkeys'
import { Divider } from '@blueprintjs/core';
import '../constants/ColorCodes.css';
import Stepper from "../components/Stepper/Stepper";
import MenuBar from '../components/MenuBar/MenuBar';
import ConfigureSessionPage from '../pages/ConfigureSessionPage';
import TeachRPage from '../pages/TeachRPage';
import DashboardPage from '../pages/DashboardPage';

const steps = ['Configure Session', 'Teach-R', 'End Session'];

/**
 * Main page of the application with a horizontal stepper that navigates through the different stages of a session.
 * 1. configuration
 * 2. actual session 
 * 3. evaluation of the session
 * 
 * @returns {JSX.Element} The rendered `MainPage` component.
 */
const MainPage = () => {
    const [currentStep, setCurrentStep] = useState(0);

    const handleNextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
        else {
            setCurrentStep(0);
        }
    };

    const renderPage = () => {
        switch (currentStep) {
            case 0:
                return <ConfigureSessionPage onNext={handleNextStep} />;
            case 1:
                return <TeachRPage onNext={handleNextStep} />;
            case 2:
                return <DashboardPage onNext={handleNextStep} />;
            //case 3:
            //    return <Dashboard/>;
            default:
                return <div>Unknown Step</div>;
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', backgroundColor: 'var(--background)', width: "100vw", height:"100vh" }}>
            <Hotkeys />
            <MenuBar onStepChange={setCurrentStep} /> {/*VERSION WITHOUT DEBUG BUTTONS: <MenuBar />*/}
            <Divider style={{ backgroundColor: 'var(--gray_1)' }} />
            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-start', backgroundColor: 'var(--background)' }}>
                Links
                <Stepper steps={steps} currentStep={currentStep} orientation="horizontal" />
                Rechts
            </div>
            
            
            {/*<Stepper steps={steps} currentStep={currentStep} orientation="horizontal" />*/}
            <Divider style={{ backgroundColor: 'var(--gray_1)' }} />
            <div>{renderPage()}</div>
        </div>
    );
};

export default MainPage;