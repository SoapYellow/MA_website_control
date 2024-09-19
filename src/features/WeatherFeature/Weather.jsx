import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '@blueprintjs/core';
import { setSunny, setRaining, setSnowing } from './WeatherSlice';
import './Weather.css';

const Weather = () => {
    const dispatch = useDispatch();
    const [selectedWeather, setSelectedWeather] = useState('sunny');

    const handleWeatherChange = (weather) => {
        setSelectedWeather(weather);
        switch (weather) {
            case 'sunny':
                dispatch(setSunny());
                break;
            case 'raining':
                dispatch(setRaining());
                break;
            case 'snowing':
                dispatch(setSnowing());
                break;
            default:
                break;
        }
    };

    return (
        <div className="weather-container">
            <div
                className={`weather-icon ${selectedWeather === 'sunny' ? 'active' : ''}`}
                onClick={() => handleWeatherChange('sunny')}
            >
                <Icon icon="flash" iconSize={32} />
            </div>
            <div
                className={`weather-icon ${selectedWeather === 'raining' ? 'active' : ''}`}
                onClick={() => handleWeatherChange('raining')}
            >
                <Icon icon="rain" iconSize={32} />
            </div>
            <div
                className={`weather-icon ${selectedWeather === 'snowing' ? 'active' : ''}`}
                onClick={() => handleWeatherChange('snowing')}
            >
                <Icon icon="snowflake" iconSize={32} />
            </div>
        </div>
    );
};

export default Weather;
