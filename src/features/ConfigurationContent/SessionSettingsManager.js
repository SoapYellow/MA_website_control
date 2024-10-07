import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    selectNumStudents, selectUnrestLevel, selectIsSilentWork,
    selectInterventionType, setNumStudents, setUnrestLevel, setIsSilentWork,
    setInterventionType, selectLogFileName, selectEventLogging, selectIsRecording,
    setLogFileName, setEventLogging, setIsRecording, resetDefaults
} from './ConfigurationOptionsSlice';
import { selectNoiseLevel, changeNoiseLevel } from '../classState/studentsSlice';
import { selectWeather, setSunny, setRaining, setSnowing } from '../SessionSettings/WeatherSlice';
import {
    selectChair, selectClassroom, selectFront, selectOutdoor, selectMessiness,
    selectIsEnabled, loadRoomModuleOptions
} from './ConfigureRoomModulesSlice';

/**
 * SessionSettingsManager is a React component that handles session settings, allowing the user to:
 * - Save the current configuration to a JSON file.
 * - Load session configuration from a JSON file.
 * - Reset all configuration options to default values.
 *
 * @returns {object} - Returns methods to save, load, and reset session settings.
 */
const SessionSettingsManager = () => {
    const dispatch = useDispatch();

    // Get session options from the Redux Store
    const numStudents = useSelector(selectNumStudents);
    const unrestLevel = useSelector(selectUnrestLevel);
    const isSilentWork = useSelector(selectIsSilentWork);
    const interventionType = useSelector(selectInterventionType);

    const noiseLevel = useSelector(selectNoiseLevel);
    const weatherState = useSelector(selectWeather);

    const logFileName = useSelector(selectLogFileName);
    const eventLogging = useSelector(selectEventLogging);
    const isRecording = useSelector(selectIsRecording);

    // Get room module options from the Redux Store
    const isEnabled = useSelector(selectIsEnabled);
    const selectedChair = useSelector(selectChair);
    const selectedClassroom = useSelector(selectClassroom);
    const selectedFront = useSelector(selectFront);
    const selectedOutdoor = useSelector(selectOutdoor);
    const messiness = useSelector(selectMessiness);

    // Save current settings
    const saveSettings = () => {
        const weather = {
            isSunny: weatherState === 'sunny',
            isRaining: weatherState === 'raining',
            isSnowing: weatherState === 'snowing'
        };

        const roomModuleOptions = {
            isEnabled,
            chair: selectedChair,
            classroom: selectedClassroom,
            front: selectedFront,
            outdoor: selectedOutdoor,
            messiness,
        };

        const settings = {
            numStudents,
            unrestLevel,
            isSilentWork,
            interventionType,
            noiseLevel,
            weather,
            logFileName,
            eventLogging,
            isRecording,
            roomModuleOptions,
        };

        const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(settings))}`;
        const link = document.createElement('a');
        link.href = jsonString;
        link.download = 'session-settings.json';
        link.click();
    };

    // Load settings from JSON file
    const loadSettings = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const settings = JSON.parse(e.target.result);
                dispatch(setNumStudents(settings.numStudents));
                dispatch(setUnrestLevel(settings.unrestLevel));
                dispatch(setIsSilentWork(settings.isSilentWork));
                dispatch(setInterventionType(settings.interventionType));
                dispatch(changeNoiseLevel(settings.noiseLevel));

                const weather = settings.weather;
                if (weather.isSunny) dispatch(setSunny());
                if (weather.isRaining) dispatch(setRaining());
                if (weather.isSnowing) dispatch(setSnowing());

                dispatch(setLogFileName(settings.logFileName));
                dispatch(setEventLogging(settings.eventLogging));
                dispatch(setIsRecording(settings.isRecording));

                if (settings.roomModuleOptions) {
                    dispatch(loadRoomModuleOptions(settings.roomModuleOptions));
                }
            };
            reader.readAsText(file);
        }
    };

    // Create file input for loading a file
    const triggerLoadFile = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = loadSettings;
        input.click();
    };

    // Reset to default settings
    const resetToDefaultSettings = () => {
        dispatch(resetDefaults());
    };

    return { saveSettings, triggerLoadFile, resetToDefaultSettings };
};

export default SessionSettingsManager;
