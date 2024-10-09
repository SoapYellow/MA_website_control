import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, InputGroup, Divider } from '@blueprintjs/core';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import ScenarioEvent from "../../components/ScenarioEditor/ScenarioEvent";
import './ConfigurationStyle.css';

const ConfigureScenario = () => {
    const [scenarioName, setScenarioName] = useState("");
    const [showScenarioEditor, setShowScenarioEditor] = useState(false);
    const [events, setEvents] = useState([]);
    const dispatch = useDispatch();

    // Drag and Drop functionality
    const handleOnDragEnd = (result) => {
        if (!result.destination) return;
        const items = Array.from(events);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);
        setEvents(items);
    };

    // Adding a new Scenario Event
    const addScenarioEvent = () => {
        setEvents([
            ...events,
            { time: '', target: '', actionType: 'sound', actionValue: '', duration: '' }
        ]);
    };

    // Updating a single Scenario Event
    const updateScenarioEvent = (index, updatedEvent) => {
        const newEvents = events.map((event, i) => (i === index ? updatedEvent : event));
        setEvents(newEvents);
    };

    // Deleting a Scenario Event
    const deleteScenarioEvent = (index) => {
        const newEvents = events.filter((_, i) => i !== index);
        setEvents(newEvents);
    };

    /* XML related */
    const handleNewScenario = () => {
        setScenarioName("");
        setEvents([]);
        setShowScenarioEditor(true);
    };

    const handleLoadScenario = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(e.target.result, 'application/xml');

            const loadedScenarioName = xmlDoc.getElementsByTagName('ScenarioName')[0].textContent;

            const loadedEvents = Array.from(xmlDoc.getElementsByTagName('ScenarioEventXML')).map(eventNode => {
                const action = eventNode.getElementsByTagName('action')[0].textContent;
                const [actionType, actionValue] = action.split(':'); // Decompose into sound:filename or anim:animationname

                return {
                    time: eventNode.getElementsByTagName('time')[0].textContent,
                    target: eventNode.getElementsByTagName('target')[0].textContent,
                    actionType: actionType,
                    actionValue: actionValue,
                    duration: eventNode.getElementsByTagName('duration')[0].textContent
                };
            });

            setScenarioName(loadedScenarioName);
            setEvents(loadedEvents);
            setShowScenarioEditor(true);
        };

        reader.readAsText(file);
    };

    const handleSaveScenario = () => {
        const xmlContent = buildScenarioXML(scenarioName, events);
        const blob = new Blob([xmlContent], { type: 'application/xml' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${scenarioName || 'scenario'}.xml`;

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
    };

    const buildScenarioXML = (scenarioName, events) => {
        let xmlContent = `<?xml version="1.0" encoding="utf-8"?>\n`;
        xmlContent += `<ScenarioSequenceXML>\n`;
        xmlContent += `\t<ScenarioName>${scenarioName}</ScenarioName>\n`;

        events.forEach((event) => {
            const actionPrefix = event.actionType === 'sound' ? 'sound:' : 'anim:';
            xmlContent += `\t<ScenarioEventXML>\n`;
            xmlContent += `\t\t<time>${event.time}</time>\n`;
            xmlContent += `\t\t<target>${event.target}</target>\n`;
            xmlContent += `\t\t<action>${actionPrefix}${event.actionValue}</action>\n`;
            xmlContent += `\t\t<duration>${event.duration}</duration>\n`;
            xmlContent += `\t</ScenarioEventXML>\n`;
        });

        xmlContent += `</ScenarioSequenceXML>`;
        return xmlContent;
    };

    return (
        <div className="config-options-container">
            <div className="config-section button-group">
                {/* NEW */}
                <Button onClick={handleNewScenario}>New Scenario</Button>

                {/* LOAD */}
                <input
                    type="file"
                    accept=".xml"
                    id="file-input"
                    style={{ display: 'none' }}
                    onChange={handleLoadScenario}
                />
                <Button onClick={() => document.getElementById('file-input').click()}>
                    Load Scenario
                </Button>

                {/* SAVE */}
                <Button onClick={handleSaveScenario}>Save Scenario</Button>
            </div>
            <p className="custom-explanation">
                Scenarios are usually saved in: vr-klassenzimmer\Assets\StreamingAssets\Config~\sequence
            </p>

            <Divider />

            {showScenarioEditor && (
                <div className="config-section">
                    <label className="custom-label">Scenario Name</label>
                    <InputGroup
                        value={scenarioName}
                        onChange={(e) => setScenarioName(e.target.value)}
                        placeholder="Enter scenario name"
                    />
                    <Divider />
                </div>
            )}

            {/* Drag & Drop Context for Scenario Events */}
            {showScenarioEditor && (
                <div className="config-section" style={{ justifyContent: "flex-end" }}>
                    <Button onClick={addScenarioEvent}>Add Scenario Event</Button>
                    <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", marginTop: "23px", marginBottom: "0px" }}>
                        <Divider />
                        <p>Starting Time [sec]</p>
                        <Divider/>
                        <p>Target</p>
                        <Divider />
                        <p>Type</p>
                        <Divider />
                        <p>Filename</p>
                        <Divider />
                        <p>Duration [sec]</p>
                        <Divider />
                    </div>
                    <Divider/>

                    <DragDropContext onDragEnd={handleOnDragEnd}>
                        <Droppable droppableId="scenarioEvents">
                            {(provided) => (
                                <div {...provided.droppableProps} ref={provided.innerRef}>
                                    {events.map((event, index) => (
                                        <Draggable key={index} draggableId={`event-${index}`} index={index}>
                                            {(provided) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                >
                                                    <ScenarioEvent
                                                        event={event}
                                                        onChange={(updatedEvent) =>
                                                            updateScenarioEvent(index, updatedEvent)
                                                        }
                                                        onDelete={() => deleteScenarioEvent(index)}
                                                    />
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                </div>
            )}
        </div>
    );
};

export default ConfigureScenario;
