import React from 'react';
import { Button } from '@blueprintjs/core';

const SidebarToggleButton = ({ collapsed, position, toggleCollapse }) => {
    // Define the icon based on the sidebar's position and state
    const getIcon = () => {
        if (position === 'Top') {
            return collapsed ? 'chevron-down' : 'chevron-up';
        }
        if (position === 'Bottom') {
            return collapsed ? 'chevron-up' : 'chevron-down';
        }
        if (position === 'Left') {
            return collapsed ? 'chevron-right' : 'chevron-left';
        }
        if (position === 'Right') {
            return collapsed ? 'chevron-left' : 'chevron-right';
        }
        return 'chevron-down'; // Default icon
    };

    // Style based on the sidebar's position
    const buttonStyle = {
        position: 'absolute', // Absolute positioning relative to the sidebar
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '2px', // Add some margin for better placement
    };

    if (position === 'Top') {
        buttonStyle.bottom = 0; 
        buttonStyle.left = '50%'; 
        buttonStyle.transform = 'translateX(-50%)';
    } else if (position === 'Bottom') {
        buttonStyle.top = 0; 
        buttonStyle.left = '50%';
        buttonStyle.transform = 'translateX(-50%)';
    } else if (position === 'Left') {
        buttonStyle.right = 0;
        buttonStyle.top = '50%';
        buttonStyle.transform = 'translateY(-50%)';
    } else if (position === 'Right') {
        buttonStyle.left = 0;
        buttonStyle.top = '50%';
        buttonStyle.transform = 'translateY(-50%)';
    }

    return (
        <Button
            icon={getIcon()}
            onClick={toggleCollapse}
            className="bp3-minimal"
            style={buttonStyle}
        />
    );
};

export default SidebarToggleButton;
