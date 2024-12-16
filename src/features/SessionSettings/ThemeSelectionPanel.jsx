import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useContentIsActive } from '../../components/FeatureCard/ContentIsActiveContext';
import { Button, Menu, MenuItem, Popover, PopoverInteractionKind, Position } from '@blueprintjs/core';

import { emit, emitJson } from '../websocket/websocketSlice'
import { selectThemeList, selectCurrentTheme, selectTheme } from './ThemeSlice'
import './ThemeSelectionPanel.css';

const ThemeSelectionPanel = () => {
    const dispatch = useDispatch();
    const themes = useSelector(selectThemeList);
    const selectedTheme = useSelector(selectCurrentTheme);

    useEffect(() => {
        requestThemes();
    }, []);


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
{/*            <h6>Select Theme</h6>*/}
            {themes.length > 0 ? (
                <Popover
                    interactionKind={PopoverInteractionKind.CLICK}
                    position={Position.BOTTOM_LEFT}
                    content={
                        <div style={{ maxHeight: '50vh', overflowY: 'auto' }}>
                            <Menu>
                                {themes.map((theme) => (
                                    <MenuItem
                                        key={theme}
                                        text={theme}
                                        onClick={() => handleThemeChange(theme)}
                                        active={theme === selectedTheme}
                                    />
                                ))}
                            </Menu>
                        </div>
                    }
                >
                    <Button text={selectedTheme || 'Select a Theme'} rightIcon="caret-down" />
                </Popover>
            ) : (
            <p>Requesting themes from Unity...</p>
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