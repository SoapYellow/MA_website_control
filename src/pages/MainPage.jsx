import React, { useState } from 'react';
import Stepper from "../components/Stepper/Stepper";
import MenuBar from './MenuBar';
import ConfigureSessionPage from '../pages/ConfigureSessionPage';
import TeachRPage from '../pages/TeachRPage';
import DashboardPage from '../pages/DashboardPage';

const steps = ['Configure Session', 'Teach-R', 'Dashboard'];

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
            default:
                return <div>Unknown Step</div>;
        }
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', margin: '0', padding: '0', backgroundColor: 'red' }}>
            <div>
                <MenuBar />
            </div>
            <div>
                <Stepper steps={steps} currentStep={currentStep} />
                <div>{renderPage()}</div>
            </div>
        </div>
    );
};

export default MainPage;