import React, { useState } from 'react';
import './CollapsibleContainer.css';

/* 
    This component should contain the individual features of Teach-R. 
    It can be folded away to save space on the side when not in use. 
    In addition, the entire component can be deactivated, which can 
    also be seen visually.
*/
const CollapsibleContainer = ({
    name, 
    defaultCollapsed = false,
    orientation = 'vertical',
    disabled = false,
    children,
    default_width = 100,
    default_height = 100
}) => {
    const [collapsed, setCollapsed] = useState(defaultCollapsed);

    const toggleCollapse = () => {
        if (!disabled) {
            setCollapsed(!collapsed);
        }
    };

    return (
        <div className={`collapsible-container ${orientation} ${disabled ? 'disabled' : ''} ${collapsed ? 'collapsed' : ''}`}>
            <div className="header" onClick={toggleCollapse}>
                <button className="collapse-button" disabled={disabled}>
                    {disabled ? '\u2300' : collapsed ? '\u23F7' : '\u23F6'}
                </button>
                <span className="container-name">{name}</span>
            </div>
            {!collapsed && !disabled && (
                <div className="content">
                    {children}
                </div>
            )}
        </div>
    );
};

export default CollapsibleContainer;
