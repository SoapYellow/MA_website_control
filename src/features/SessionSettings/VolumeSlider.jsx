import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Slider } from '@blueprintjs/core';
import { changeNoiseLevel, selectNoiseLevel } from '../classState/studentsSlice';
import './VolumeSlider.css';


const VolumeSlider = () => {
    const dispatch = useDispatch();
    const level = useSelector(selectNoiseLevel);

    const handleSliderChange = (value) => {
        dispatch(changeNoiseLevel(value));
    };

    return (
        <div className="volume-slider">
            {/*<label htmlFor="volume">Classroom Noise Level: {level}</label>*/}
            <Slider
                min={0}
                max={4}
                stepSize={1}
                labelStepSize={1}
                value={level}
                onChange={handleSliderChange} 
                className="custom-slider"
            />
            <div className="volume-labels">
                <span>Quiet</span>
                <span>Loud</span>
            </div>
        </div>
    );
};

export default VolumeSlider
