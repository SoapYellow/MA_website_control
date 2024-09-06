import React from 'react';
import { Button } from '@blueprintjs/core';
import './CollapsibleSection.css';

const CollapsibleSection = ({ collapsible = false, position, title, children }) => {
    const [collapsed, setCollapsed] = React.useState(false);

    const toggleCollapse = () => {
        if (collapsible) {
            setCollapsed(!collapsed);
        }
    };

    const getIcon = () => {
        switch (position) {
            case 'top':
                return collapsed ? 'chevron-down' : 'chevron-up';
            case 'bottom':
                return collapsed ? 'chevron-up' : 'chevron-down';
            case 'left':
                return collapsed ? 'chevron-right' : 'chevron-left';
            case 'right':
                return collapsed ? 'chevron-left' : 'chevron-right';
            default:
                return 'chevron-down';
        }
    };

    return (
        <div className={`collapsible-section ${position} ${collapsed ? 'collapsed' : ''}`}>
            <div className="collapsible-header">
                <span>{title}</span>
                {collapsible && (
                    <Button
                        icon={getIcon()}
                        onClick={toggleCollapse}
                        className="bp3-minimal toggle-button"
                    />
                )}
            </div>
            <div className="content">
                {children}
            </div>
        </div >
    );
};

export default CollapsibleSection;