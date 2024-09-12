import React, { useState } from 'react';
import { Card } from "@blueprintjs/core";
import './FeatureCard.css';

/**
 * The `FeatureCard` component represents an individual feature card with optional collapsible functionality.
 * It is a child element of `XXX` for drag-and-drop functionality.
 * 
 * @param {object} props - The properties object.
 * @param {string} props.title - The title of the feature card.
 * @param {boolean} props.collapsible - Determines if the card can be collapsed or expanded.
 * @param {string} [props.orientation='vertical'] - Defines the orientation of the card. Can be 'vertical' or 'horizontal'.
 * @param {React.ReactNode} props.children - The content to be displayed inside the card when not collapsed.
 * 
 * @returns {JSX.Element} The rendered `FeatureCard` component.
 * 
 * @example
 * <FeatureCard title="My Feature" collapsible={true} orientation="horizontal">
 *     <p>This is the content of the card.</p>
 * </FeatureCard>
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
