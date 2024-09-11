import React from 'react';
import { Button } from '@blueprintjs/core';
import './CollapsibleSection.css';

/**
 * This component is a sidebar that can be collapsible. It contains individual features 
 * (@see{FeatureCard}, which can be moved within their @see{CollapsibleSection} using drag&drop.)
 * @param {any} param0
 * @returns
 */
const CollapsibleSection = ({ collapsible = false, position, title, size = 140, children }) => {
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

    const sectionStyle = {
        flexBasis: collapsed ? `${size}px` : 'auto',
        height: collapsed && (position === 'top' || position === 'bottom') ? `${size}px` : 'auto',
        width: collapsed && (position === 'left' || position === 'right') ? `${size}px` : 'auto',
    };

    return (
        <div className={`collapsible-section ${position} ${collapsed ? 'collapsed' : ''}`}>
            <div className="collapsible-header">
                <span>{title}</span>
                {collapsible && (
                    <Button
                        icon={getIcon()}
                        onClick={toggleCollapse}
                        className="toggle-button"
                        padding={0}
                        margin={0}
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