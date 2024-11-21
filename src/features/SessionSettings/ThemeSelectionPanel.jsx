import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useContentIsActive } from '../../components/FeatureCard/ContentIsActiveContext';
import { Button } from '@blueprintjs/core';

import { emit, emitJson } from '../websocket/websocketSlice'
import { selectThemeList, selectCurrentTheme, selectTheme } from './ThemeSlice'
import './ThemeSelectionPanel.css';

const ThemeSelectionPanel = () => {
    const dispatch = useDispatch();
    const themes = useSelector(selectThemeList);
    const selectedTheme = useSelector(selectCurrentTheme);

    // Function to handle theme selection
    const handleThemeChange = (themeChange) => {
        dispatch(selectTheme(themeChange));
        emit({
            type: 'themeChange',
            theme: themeChange,
            skip: true, // ToDo
            globalKnowledge: false // ToDo
        })
        
    };

    return (
        <div className="theme-selection-panel">
            <h6>Select Theme</h6>
            {themes.length > 0 ? (
                <div className="bp3-popover-target">
                    <Button text={selectedTheme || 'Select a Theme'} rightIcon="caret-down" />
                    <div className="bp3-popover-content">
                        {themes.map((theme) => (
                            <Button
                                key={theme}
                                text={theme}
                                onClick={() => handleThemeChange(theme)}
                                intent={theme === selectedTheme ? 'primary' : 'none'}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <p>Asking Unity for themes...</p>
            )}
        </div>
    );
};

// Request themes from Unity
export const requestThemes = () => {
    console.log('Requesting themes from Unity...');
    emitJson('requestThemes', {});
};

export default ThemeSelectionPanel;