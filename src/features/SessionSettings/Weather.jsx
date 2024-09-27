import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '@blueprintjs/core';
import { setSunny, setRaining, setSnowing } from './WeatherSlice';
import { emit } from '../websocket/websocketSlice'
import './Weather.css';

/**
 * Weather Component
 *
 * This component provides an interface for selecting different weather conditions 
 * (sunny, raining, snowing). The selected weather condition updates both the Redux store 
 * and sends a command to Unity via a WebSocket to synchronize the state across different systems.
 *
 * The component displays three weather icons (sunny, raining, snowing), and users can 
 * toggle between them by clicking the corresponding icon. The currently selected weather 
 * is visually highlighted.
 *
 * Props:
 * - None
 *
 * Example:
 * <Weather />
 *
 * Notes:
 * - The component interacts with a WebSocket to send weather commands to Unity 
 *   (`emit({ type: 'manageWeather', command: 'sunny' })`).
 * - The weather state only reflects pure weather conditions (sunny, raining, snowing), 
 *   and additional data such as wind force or temperature is not currently processed.
 */
const Weather = () => {
    const dispatch = useDispatch();
    const weatherState = useSelector((state) => state.weather || {});
    const { isSunny, isRaining, isSnowing } = weatherState;
    const [selectedWeather, setSelectedWeather] = useState('sunny');

    // Set the selected weather depending on the state in the Redux Store
    useEffect(() => {
        if (isSunny) {
            setSelectedWeather('sunny');
        } else if (isRaining) {
            setSelectedWeather('raining');
        } else if (isSnowing) {
            setSelectedWeather('snowing');
        }
    }, [isSunny, isRaining, isSnowing]);

    // change the weather in the store and send the change to Unity if one of the buttons is used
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
