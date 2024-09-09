import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import FeatureCard from './FeatureCard';
import './FeatureCardList.css';
import CollapsibleContainer from '../CollapsibleContainer';

const FeatureCardList = ({ cards, orientation = 'vertical' }) => {
    const [cardOrder, setCardOrder] = useState([]);

    useEffect(() => {
        const savedOrder = JSON.parse(localStorage.getItem('cardOrder'));
        if (savedOrder) {
            setCardOrder(savedOrder);
        } else {
            setCardOrder(cards);
        }
    }, [cards]);

    useEffect(() => {
        localStorage.setItem('cardOrder', JSON.stringify(cardOrder));
    }, [cardOrder]);

    const onDragEnd = (result) => {
        if (!result.destination) return;

        const updatedOrder = Array.from(cardOrder);
        const [reorderedItem] = updatedOrder.splice(result.source.index, 1);
        updatedOrder.splice(result.destination.index, 0, reorderedItem);

        setCardOrder(updatedOrder);
    };

    return (
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="cards" direction={orientation === 'vertical' ? 'vertical' : 'horizontal'}>
                {(provided) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`feature-card-list ${orientation}`}
                    >
                        {cardOrder.map((card, index) => (
                            <Draggable key={card.id} draggableId={card.id} index={index}>
                                {(provided) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        className="draggable-card"
                                    >
                                        <FeatureCard
                                            title={card.title}
                                            collapsible={card.collapsible}
                                            orientation={orientation}
                                        >
                                            {card.content}
                                        </FeatureCard>
                                    </div>
                                )}
                            </Draggable>
                        ))}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </DragDropContext>
    );
};

export default FeatureCardList;
