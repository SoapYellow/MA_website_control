import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setTab } from '../components/PageTabs/tabSlice';
import ConfigureTabs from "../components/ConfigureTabs/ConfigureTabs";

const ConfigureSessionPage = () => {
    const dispatch = useDispatch();
    const activeTab = useSelector((state) => state.configureTabs.activeTab);

    const getTabContent = () => {
        switch (activeTab) {
            case 1:
                return "Options Content";
            case 2:
                return "Scenario Content";
            case 3:
                return "Presentation Content";
            case 4:
                return "Room Modules Content";
            case 5:
                return "Documentation Content";
            default:
                return "No Content Available";
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', margin: '0', padding: '0' }}>
            <div style={{ width: '450px', height: '100%', display: 'flex', flexDirection: 'column' }}>
                <ConfigureTabs />
            </div>
            {/* Right area: Contents */}
            <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                {/* Top line with text and button */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #ccc' }}>
                    <p style={{ margin: 0 }}>
                        The configuration can only be carried out if there is <u>no connection to Unity</u>.
                        When you are finished with the configuration, press the button:
                    </p>
                    <button onClick={() => dispatch(setTab(2))}>Config finished</button>
                </div>
                {/* Lower part: Main content */}
                <div style={{ flexGrow: 1, padding: '20px' }}>
                    <h2>{getTabContent()}</h2>
                </div>
            </div>
        </div>
    );
};

export default ConfigureSessionPage;
