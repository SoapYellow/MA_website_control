import { configureStore } from '@reduxjs/toolkit'
import studentsReducer from '../features/classState/studentsSlice'
import websocketReducer from '../features/websocket/websocketSlice'
import scenarioReducer from '../features/scenario/scenarioSlice'
import canvasReducer from '../features/classCanvas/canvasSlice'
import scheduleReducer from '../features/schedule/scheduleSlice'
import behaviourControlsReducer from '../features/behaviourControls/behaviourControlsSlice'
import replayReducer from '../features/replay/replaySlice'
import weatherReducer from '../features/SessionSettings/WeatherSlice'
import heatmapReducer from '../features/heatmap/heatmapSlice'
import classSelectionReducer from '../features/classSelection/classSlice'
//import presentationReducer from '../features/presentation/presentationSlice'
import recordSlice from '../features/replay/recordSlice'
import configurationReducer from '../features/ConfigurationContent/ConfigurationOptionsSlice'
import roomModuleReducer from '../features/ConfigurationContent/ConfigureRoomModulesSlice'
import presentationReducer from '../features/ConfigurationContent/ConfigurePresentationSlice'
import ThemeSliceReducer from '../features/SessionSettings/ThemeSlice'
import ScenarioSliceReducer from '../features/SessionSettings/ScenarioSlice'
import DataCollectionReducer from '../features/SessionSettings/DataCollectionSlice'

export default configureStore({
    reducer: {
        students: studentsReducer,
        websocket: websocketReducer,
        scenario: scenarioReducer,
        canvas: canvasReducer,
        schedule: scheduleReducer,
        behaviourControls: behaviourControlsReducer,
        replay: replayReducer,
        record: recordSlice,
        weatherManager: weatherReducer,
        heatmap: heatmapReducer,
        classSelection: classSelectionReducer,
        presentation: presentationReducer,
        configuration: configurationReducer,
        roomModules: roomModuleReducer,
        themes: ThemeSliceReducer,
        scenarios: ScenarioSliceReducer,
        dataCollection: DataCollectionReducer,
  },
});
