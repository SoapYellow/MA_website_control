import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Icon } from '@blueprintjs/core';
import { setSunny, setRaining, setSnowing } from './WeatherSlice';
import { emit } from '../websocket/websocketSlice'
import './Weather.css';

const Weather = () => {
    const dispatch = useDispatch();
    const [selectedWeather, setSelectedWeather] = useState('sunny');

    const handleWeatherChange = (weather) => {
        setSelectedWeather(weather);
        switch (weather) {
            case 'sunny':
                dispatch(setSunny());
                emit({ type: 'manageWeather', command: 'sunny' })
                break;
            case 'raining':
                dispatch(setRaining());
                emit({ type: 'manageWeather', command: 'raining' })
                break;
            case 'snowing':
                dispatch(setSnowing());
                emit({ type: 'manageWeather', command: 'snowing' })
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
