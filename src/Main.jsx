import React from 'react'
import { useSelector } from 'react-redux'
import './OldSidebar.css'
import { Link, Routes, Route, HashRouter as Router } from 'react-router-dom'
import Hotkeys from './Hotkeys'
import * as pages from './pages'
import SchoolGong from "./features/schoolGong/SchoolGong";
import { availableHandlersSelector } from './features/websocket/websocketSlice'
import Dropdown from './components/Dropdown';
import Schedule from './features/schedule/Schedule';

const NavBar = () => (
    <nav className='navbar navbar-dark sticky-top bg-dark flex-md-nowrap p-0 shadow'>
        <Link className='navbar-brand col-md-3 col-lg-2 mr-0 px-3' to='/'>Teach-R</Link>
        <button
            className='navbar-toggler position-absolute d-md-none collapsed'
            type='button'
            data-toggle='collapse'
            data-target='#sidebarMenu'
            aria-controls='sidebarMenu'
            aria-expanded='false'
            aria-label='Toggle navigation'
        >
            <span className='navbar-toggler-icon' />
        </button>
    </nav>
);

/* Contains the dropdown menu, the school gong and the events (scenarios).*/
const SidebarMenu = () => {
    const availableHandlers = useSelector(availableHandlersSelector);

    const reduceReplay = availableHandlers.replay &&
        availableHandlers.setReplayLength &&
        availableHandlers.submitRecording &&
        availableHandlers.recordingError &&
        availableHandlers.replaySync &&
        availableHandlers.replayState;

    const menuItems = [
        { to: "/scenario", label: "Scenario", disabled: false },
        { to: "/replay", label: "Record/Replay", disabled: !reduceReplay },
        { to: "/Weather", label: "Weather", disabled: true },
        { to: "/classSelection", label: "Class Selection", disabled: false },
        { to: "/heatmap", label: "Heatmap", disabled: false },
        { to: "/presentation", label: "Presentation", disabled: !availableHandlers.syncSlide },
        { to: "/mainPage", label: "MainPage", disabled: false }
    ];

    return (
        <nav id='sidebarMenu' className='d-md-block bg-light sidebar collapse' style={{ width: '200px' }}>
            <div className='sidebar-sticky pt-0'>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    {/* Menu Dropdown */}
                    <Dropdown title="Menu" items={menuItems} />
                    {/* Home Button */}
                    <Link to="/" className="btn btn-light sidebar-home-btn">Home</Link>
                </div>
                {/* SchoolGong */}
                <div className="px-0">
                    <SchoolGong />
                </div>
                {/*<div className="px-0">*/}
                {/*    <SchoolGong />*/}
                {/*</div>*/}
                {/* Schedule */}
                <div className="px-0">
                    <Schedule />
                </div>
            </div>
        </nav>
    );
};

const Main = () => (
    <Router>
        {/* Logic Components */}
        <Hotkeys />

        {/* Pages */}
        {/*<NavBar />*/}
        <div className='container-fluid' style={{ backgroundColor: "gray" }}>
            <main className='ml-sm-auto' role='main'>
                <Routes>
                    <Route path="/" element={<pages.Dashboard />} />
                    <Route path="/scenario" element={<pages.Scenario />} />
                    <Route path="/Weather" element={<pages.Weather />} />
                    <Route path="/replay" element={<pages.Replay />} />
                    <Route path="/heatmap" element={<pages.Heatmap />} />
                    <Route path="/classSelection" element={<pages.ClassSelection />} />
                    <Route path="/presentation" element={<pages.Presentation />} />
                    <Route path="/mainPage" element={<pages.MainPage />} />
                </Routes>
            </main>
            {/*<div className='row'>*/}
            {/*    */}{/* Sidebar, contains Dropdown, SchoolGong and Events (Scenarios with Timer).*/}
            {/*    */}{/*<div className='col-md-2'>*/}
            {/*    */}{/*    <SidebarMenu />*/}
            {/*    */}{/*</div>*/}
            {/*    */}{/* Main content that starts after the sidebar */}
            {/*    <main className='ml-sm-auto' role='main'>*/}
            {/*        <Routes>*/}
            {/*            <Route path="/" element={<pages.Dashboard />} />*/}
            {/*            <Route path="/scenario" element={<pages.Scenario />} />*/}
            {/*            <Route path="/Weather" element={<pages.Weather />} />*/}
            {/*            <Route path="/replay" element={<pages.Replay />} />*/}
            {/*            <Route path="/heatmap" element={<pages.Heatmap />} />*/}
            {/*            <Route path="/classSelection" element={<pages.ClassSelection />} />*/}
            {/*            <Route path="/presentation" element={<pages.Presentation />} />*/}
            {/*            <Route path="/mainPage" element={<pages.MainPage />} />*/}
            {/*        </Routes>*/}
            {/*    </main>*/}
            {/*</div>*/}
        </div>
    </Router>
)

export default Main
