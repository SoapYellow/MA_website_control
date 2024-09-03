import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTab } from '../components/PageTabs/tabSlice';
import ConfigureTabs from "../components/ConfigureTabs/ConfigureTabs";
import ConfigureOptions from '../features/ConfigurationContent/ConfigureOptions'
import ConfigureScenario from '../features/ConfigurationContent/ConfigureScenario'
import ConfigurePresentation from '../features/ConfigurationContent/ConfigurePresentation'
import ConfigureRoomModules from '../features/ConfigurationContent/ConfigureRoomModules'
import ConfigureDocumentation from '../features/ConfigurationContent/ConfigureDocumentation'

const ConfigureSessionPage = () => {
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.configureTabs.activeTab);

    const tabComponents = {
        1: ConfigureOptions,
        2: ConfigureScenario,
        3: ConfigurePresentation,
        4: ConfigureRoomModules,
        5: ConfigureDocumentation
    };

    /*Get the appropriate component based on activeTab*/
    const ActiveComponent = tabComponents[activeTab];

    return (
        <div style={{ height: '100vh', display: 'flex', margin: '0', padding: '0' }}>
            <div style={{ width: '150px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <ConfigureTabs />
            </div>
            {/* Right area: Contents */}
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Top line with text and button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0px', borderBottom: '1px solid #ccc' }}>
                    <p style={{ margin: 5 }}>
                        The configuration can only be carried out if there is <u>no connection to Unity</u>.
                        When you are finished with the configuration, please start Unity and then press the button:
                    </p>
                    <button onClick={() => dispatch(setTab(2))}>Config finished</button>
                </div>
                {/* Lower part: Main content */}
                <div style={{ flexGrow: 1, padding: '0px' }}>
                    {ActiveComponent && <ActiveComponent />}
                </div>
            </div>
        </div>
    );
};

export default ConfigureSessionPage;
