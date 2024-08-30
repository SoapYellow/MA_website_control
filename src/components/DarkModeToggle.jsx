import React, { useState, useEffect } from 'react';
import './DarkModeToggle.css'

/* 
    This component is a button that can be used to switch DarkMode on and off. 
    To ensure that this also makes a visual difference, instructions for the 
    DarkMode should be stored in style files:
    [data-theme="dark"] 
    .myComponent {
       ... instructions here
    }
    In this project, there is a central css file for the colors that are used 
    by all components (@see ColorCodes.css), so that the DarkMode can be 
    conveniently adjusted in this file.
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
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    return (
        <div className='dark-mode-button'>
            <button onClick={() => setDarkMode(prevMode => !prevMode)}>
                {darkMode ? '\u25EF' : '\u25D0'}
            </button>
        </div> 
    );
};

export default DarkModeToggle;
