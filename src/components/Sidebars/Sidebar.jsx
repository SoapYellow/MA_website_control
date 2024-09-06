import React, { useState } from 'react';
//import { Drawer, Button } from '@blueprintjs/core';
import SidebarToggleButton from './SidebarToggleButton';
import './Sidebar.css';

/*
    A sidebar is a component of the WebApp that can be placed at the top, bottom, 
    left or right. It can be collapsible and adjustable in size (draggable). 
*/
const Sidebar = ({
    position = 'Left',           // Position: 'Left', 'Right', 'Top', 'Bottom'
    draggable = false,           // Whether the sidebar is draggable
    defaultSize = 140,           // Standard size (width or height)
    collapsible = false,         // Whether the sidebar can be folded in/out
    children,                    // Content of the sidebar
    style = {},                  // Additional styles
    isDragging = false           // control draggable state of content within the sidebar
}) => {
    const [size, setSize] = useState(defaultSize); // Size of the sidebar (draggable)
    const [collapsed, setCollapsed] = useState(false); // Status of the sidebar (collapsed or not)

    const handleMouseDown = (e) => {
        if (!draggable || collapsed || isDragging) return;

        const startPosition = position === 'Left' || position === 'Right' ? e.clientX : e.clientY;
        const startSize = size;

        const handleMouseMove = (moveEvent) => {
            const currentPosition = position === 'Left' || position === 'Right' ? moveEvent.clientX : moveEvent.clientY;
            const newSize = startSize + (position === 'Right' || position === 'Bottom' ? startPosition - currentPosition : currentPosition - startPosition);
            setSize(newSize);
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    const toggleCollapse = () => {
        setCollapsed(!collapsed);
    };

    const sidebarSize = collapsed ? 20 : size; // Minimum size when folding
    const sidebarStyle = {
        width: position === 'Left' || position === 'Right' ? `${sidebarSize}px` : '100%',
        height: position === 'Top' || position === 'Bottom' ? `${sidebarSize}px` : '100%',
        display: 'flex',
        flexDirection: position === 'Top' || position === 'Bottom' ? 'column' : 'row',
        cursor: draggable && !collapsed && !isDragging ? (position === 'Left' || position === 'Right' ? 'col-resize' : 'row-resize') : 'default',
        overflow: 'auto',
        ...style // additional styles
    };

    return (
        <div
            className={`sidebar ${position.toLowerCase()} ${collapsed ? 'collapsed' : ''}`}
            style={sidebarStyle}
            onMouseDown={handleMouseDown}
        >
            {!collapsed && (
                <div className="sidebar-content">
                    {children}
                </div>
            )}
            {collapsible && (
                //<div
                //    className={`toggle-button ${position.toLowerCase()}`}
                //    onClick={toggleCollapse}
                //>
                //    {position === 'Top' && (collapsed ? '\u23F7' : '\u23F6')}
                //    {position === 'Bottom' && (collapsed ? '\u23F6' : '\u23F7')}
                //    {position === 'Left' && (collapsed ? '\u23F5' : '\u23F4')}
                //    {position === 'Right' && (collapsed ? '\u23F4' : '\u23F5')}
                //</div>
                <SidebarToggleButton
                    collapsed={!collapsed}
                    position={position}
                    toggleCollapse={toggleCollapse}
                />
            )}
        </div>
    );
};

export default Sidebar;
