import React from 'react';
import './StepperStyle.css';

const Stepper = ({ steps, currentStep, onStepChange, orientation }) => {
    const isVertical = orientation === 'vertical';

    return (
        <div className={`stepper ${isVertical ? 'vertical' : ''}`}>
            {steps.map((step, index) => (
                <div key={index} className="stepper-item">
                    {index > 0 && (
                        <div className={`stepper-line ${index <= currentStep ? 'active' : ''}`}></div>
                    )}
                    <div className={`stepper-circle ${index === currentStep ? 'active' : index < currentStep ? 'completed' : ''}`}
                        onClick={() => onStepChange(index)}>
                        {index + 1}
                    </div>
                    <div className="stepper-label">{step}</div>
                </div>
            ))}
        </div>
    );
};

export default Stepper;
