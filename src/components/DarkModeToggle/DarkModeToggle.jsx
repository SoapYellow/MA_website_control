import React, { useState, useEffect } from 'react';
import { Button } from '@blueprintjs/core';
import './DarkModeToggle.css'

/**
 * `DarkModeToggle` is a button component that allows users to switch between dark and light modes.
 * It toggles the dark mode setting and updates the UI accordingly. The dark mode preference is
 * saved to the browser's local storage to persist across sessions.
 * In order to use the dark mode, you need to use ColorCodes.css for bachground, text and higlight colors.
 *
 * @component
 * @example
 * return (
 *   <DarkModeToggle />
 * );
 * @returns {JSX.Element} The rendered `DarkModeToggle` component.
 */
const DarkModeToggle = () => {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem('darkMode') === 'true';
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        localStorage.setItem('darkMode', darkMode); // save
    }, [darkMode]);

    return (
        <div className="dark-mode-button">
            <Button
                icon={darkMode ? 'moon' : 'flash'}
                minimal={true}
                onClick={() => setDarkMode(prevMode => !prevMode)}
            />
        </div>
    );
};

export default DarkModeToggle;