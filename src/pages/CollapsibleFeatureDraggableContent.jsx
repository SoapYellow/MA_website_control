import React, { useState, useCallback } from 'react';
import CollapsibleContainer from '../components/CollapsibleContainer';
import SchoolGong from "../features/schoolGong/SchoolGong";
import './CollapsibleFeatureDraggableContent.css';

const CollapsibleFeatureDraggableContent = () => {
    const [containers, setContainers] = useState([
        { id: 1, name: "Feature 11", defaultCollapsed: false, orientation: "vertical", disabled: false },
        { id: 2, name: "Feature 12", defaultCollapsed: true, orientation: "vertical", disabled: false },
        { id: 3, name: "Feature 13", defaultCollapsed: true, disabled: true },
        { id: 4, name: "Feature 14", defaultCollapsed: true, disabled: true },
        { id: 5, name: "Feature 15", defaultCollapsed: true, orientation: "vertical", disabled: false },
        { id: 6, name: "Feature 16", defaultCollapsed: true, orientation: "vertical", disabled: false },
        { id: 7, name: "Old SchoolGong", defaultCollapsed: true, orientation: "vertical", disabled: false, component: <SchoolGong /> }
    ]);

    const handleDragStart = useCallback((e, index) => {
        e.dataTransfer.setData('text/plain', index);
    }, []);

    const handleDrop = useCallback((e, index) => {
        e.preventDefault();
        const fromIndex = e.dataTransfer.getData('text/plain');
        const newContainers = [...containers];
        const [movedContainer] = newContainers.splice(fromIndex, 1);
        newContainers.splice(index, 0, movedContainer);
        setContainers(newContainers);
    }, [containers]);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column' }}>
            {containers.map((container, index) => (
                <div
                    key={container.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                    onDragOver={handleDragOver}
                >
                    <CollapsibleContainer
                        name={container.name}
                        defaultCollapsed={container.defaultCollapsed}
                        orientation={container.orientation}
                        disabled={container.disabled}
                    >
                        {container.component ? container.component : <p>Content For {container.name}</p>}
                    </CollapsibleContainer>
                </div>
            ))}
        </div>
    );
};

export default CollapsibleFeatureDraggableContent;
