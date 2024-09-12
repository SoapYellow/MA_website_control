import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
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

    // Convert children (=FeatureCards) into an array so they can be reordered
    const initialCards = React.Children.toArray(children).map((child, index) => ({
        id: `card-${index}`,
        content: child,
    }));
    const [cards, setCards] = useState(initialCards);

    const toggleCollapse = () => {
        if (collapsible) {
            setCollapsed(!collapsed);
        }
    };

    const handleOnDragEnd = (result) => {
        if (!result.destination) return;

        const items = Array.from(cards);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        setCards(items);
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
        ...(position === 'top' || position === 'bottom'
            ? {
                height: collapsed ? `auto` : '${size}px',
                width: '100%',
            }
            : {
                width: collapsed ? `$auto` : '${size}px',
                height: '100%',
            }),
    };

    return (
        <div
            className={`collapsible-section ${position} ${collapsed ? 'collapsed' : ''}`}
            style={sectionStyle}
        >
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

            <DragDropContext onDragEnd={handleOnDragEnd}>
                <Droppable droppableId="droppable-cards">
                    {(provided) => (
                        <div
                            className="content"
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                        >
                            {cards.map((card, index) => (
                                <Draggable key={card.id} draggableId={card.id} index={index}>
                                    {(provided) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                        >
                                            {card.content}
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

        </div >
    );
};

export default CollapsibleSection;