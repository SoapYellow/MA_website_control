import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectScriptInfoList, updateScriptLog } from './DataCollectionSlice';
import { emit, emitJson } from '../websocket/websocketSlice'
import { Checkbox } from "@blueprintjs/core";

const DataCollectionControlPanel = () => {
    const dispatch = useDispatch();
    const scriptInfoList = useSelector(selectScriptInfoList);

    if (!scriptInfoList) {
        return <div>No data received</div>;
    }

    // change the script log value in the store and send the change to Unity
    const handleScriptCheckboxChange = (scriptAlias, logValue) => {
        dispatch(updateScriptLog({ scriptAlias, logValue }));

        emit({
            type: 'manageScriptInfo',
            scriptAlias: scriptAlias,
            logValue: logValue,
        });
    };

    return (
        <div className="data-collection-panel">
            <h6>Script Logging Control</h6>
            {scriptInfoList.length > 0 ? (
                <div>
                    {scriptInfoList.map((scriptInfo, index) => (
                        <Checkbox
                            key={index}
                            label={scriptInfo.scriptAlias}
                            disabled={!scriptInfo.scriptAvailable}
                            checked={scriptInfo.logScript}
                            onChange={(e) => handleScriptCheckboxChange(scriptInfo.scriptAlias, e.target.checked)}
                        />
                    ))}
                </div>
            ) : (
                <p>Loading script infos from Unity...</p>
            )}
        </div>
    );
};

export default DataCollectionControlPanel;