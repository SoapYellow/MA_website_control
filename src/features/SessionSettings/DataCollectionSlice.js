import { createSlice } from '@reduxjs/toolkit';

const dataCollectionSlice = createSlice({
    name: 'dataCollection',
    initialState: {
        scriptInfoList: [],
    },
    reducers: {
        setScriptInfoList: (state, action) => {
            state.scriptInfoList = action.payload;
        },
        updateScriptLog: (state, action) => {
            console.log("received payload: ", action.payload);
            const { scriptAlias, logScript } = action.payload;
            //const booleanLogValue = logScript === "true" || logScript === true;
            //console.log("alias, logScript, booleanLog, ", scriptAlias, logScript, booleanLogValue);
            console.log("alias, logScript, ", scriptAlias, logScript);
            const script = state.scriptInfoList.find(
                (item) => item.scriptAlias === scriptAlias
            );

            if (script) {
                script.logScript = logScript;
            }
        },
    },
});

export const { setScriptInfoList, updateScriptLog } = dataCollectionSlice.actions;

export const selectScriptInfoList = (state) => state.dataCollection.scriptInfoList;

export default dataCollectionSlice.reducer;