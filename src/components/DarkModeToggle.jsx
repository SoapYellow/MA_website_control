import React, { useState, useEffect } from 'react';
import './DarkModeToggle.css'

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
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    return (
        <button onClick={() => setDarkMode(prevMode => !prevMode)}>
            {darkMode ? '\u25EF' : '\u25D0'}
        </button>
    );
};

export default DarkModeToggle;
