import React, { useState } from 'react';
import { Card } from "@blueprintjs/core";
import './FeatureCard.css';

/**
 * This component serves as a container for the individual features. It should be a 
 * child element of @see{CollapsibleContainer} so that it can be moved using drag&drop.
 * @param {any} param0
 * @returns
 */
const FeatureCard = ({ title, collapsible, orientation = 'vertical', children }) => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleCollapse = () => {
        if (collapsible) {
            setIsCollapsed(!isCollapsed);
        }
    };

    return (
        <Card className={`feature-card ${orientation}`} interactive onClick={toggleCollapse}>
            <div className="card-header">
                <h4>{title}</h4>
                {collapsible && (
                    <button className="collapse-button" onClick={toggleCollapse}>
                        {isCollapsed ? 'Expand' : 'Collapse'}
                    </button>
                )}
            </div>
            {!isCollapsed && <div className="card-content">{children}</div>}
        </Card>
    );
};

export default FeatureCard;
