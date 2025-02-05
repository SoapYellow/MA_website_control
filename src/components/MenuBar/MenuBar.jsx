import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Navbar, NavbarGroup, NavbarHeading, Button, Menu, MenuItem } from "@blueprintjs/core";
import WebsocketStatusManager from '../WebsocketStatus/WebsocketStatusManager';
import SessionSettingsManager from '../../features/ConfigurationContent/SessionSettingsManager';
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";
import TeachRIcon from '../../logos/Teach-R_Icon.png'; /* icon only */
import './MenuBar.css';

/**
 * `MenuBar` is a top navigation bar component for the teach-r web app.
 * It offers users the option of accessing settings.
 * The `MenuBar` includes:
 * - An icon and title on the left side.
 * - A Dark Mode toggle switch.
 * - A settings button that opens a dropdown menu with additional options.
 *
 * The `MenuBar` is styled using the BlueprintJS library and custom CSS to ensure it fits seamlessly into the application's design.
 * 
 * @component
 * @example
 * return (
 *   <MenuBar />
 * );
 * @returns {JSX.Element} The rendered `MenuBar` component.
 */
const MenuBar = ({ onStepChange }) => { // onstepchange is for DEBUG only, remove, if done!
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLinksOpen, setIsLinksOpen] = useState(false);

    const { saveSettings, triggerLoadFile, resetToDefaultSettings } = SessionSettingsManager();

    const menuRef = useRef(null);
    const linksRef = useRef(null);

    // close menus if clicked somewhere outside
    const handleClickOutside = useCallback((event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
            setIsMenuOpen(false);
        }
        if (linksRef.current && !linksRef.current.contains(event.target)) {
            setIsLinksOpen(false);
        }
    }, []);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [handleClickOutside]);

    const toggleMenu = (event) => {
        event.stopPropagation();
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleLinks = (event) => {
        event.stopPropagation();
        setIsLinksOpen(!isLinksOpen);
    };

    // execute selected action and close menu
    const closeMenuAndExecuteAction = (action) => {
        action();
        setIsMenuOpen(false);
    };

    const closeLinkMenuAndExecuteAction = (action) => {
        action();
        setIsLinksOpen(false);
    };

    return (
        <Navbar className="menu-bar">
            <NavbarGroup align="left">
                <img src={TeachRIcon} alt="Icon" className="menu-bar-icon" />
                <NavbarHeading>Teach-R</NavbarHeading>
            </NavbarGroup>
            <NavbarGroup align="right">
                {/* DEBUG BUTTONS */}
                <Button
                    text="Page 1"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(0)} // Switch to ConfigureSessionPage
                />
                <Button
                    text="Page 2"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(1)} // Switch to TeachRPage
                />
                <Button
                    text="Page 3"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(2)} // Switch to DashboardPage
                />

                {/* WEBSOCKET STATUS */}
                <WebsocketStatusManager />

                {/* DARKMODE */}
                <DarkModeToggle />

                {/* LINKS */}
                <div className="menu-container" ref={linksRef}>
                    <Button
                        icon="document-share"
                        minimal={true}
                        className="settings-button"
                        onClick={toggleLinks}
                    />
                    {isLinksOpen && (
                        <Menu className="settings-menu">
                            <MenuItem
                                text="Technik: www.teach-r.de"
                                icon="share"
                                onClick={() => closeLinkMenuAndExecuteAction(() => window.open('https://gitup.uni-potsdam.de/mm_vr/vr-klassenzimmer/-/wikis/home', '_blank'))}
                            />
                            <MenuItem
                                text="Forschung: https://www.uni-potsdam.de/de/multimedia/projekte/anwendungen/vr-labor-klassenzimmer"
                                icon="share"
                                onClick={() => closeLinkMenuAndExecuteAction(() => window.open('https://www.uni-potsdam.de/de/multimedia/projekte/anwendungen/vr-labor-klassenzimmer', '_blank'))}
                            />
                            <MenuItem
                                text="Lehre und Historie: https://www.e-teaching.org/praxis/erfahrungsberichte/simulationsbasierte-lehramtausbildung-mit-teach-r"
                                icon="share"
                                onClick={() => closeLinkMenuAndExecuteAction(() => window.open('https://www.e-teaching.org/praxis/erfahrungsberichte/simulationsbasierte-lehramtausbildung-mit-teach-r', '_blank'))}
                            />
                            <MenuItem
                                text="Bei Fragen und Anmerkungen, melden Sie sich gern bei Axel Wiepke <axel.wiepke@uni-potsdam.de>"
                                icon="share"
                                onClick={() => closeLinkMenuAndExecuteAction(() => window.open('mailto:axel.wiepke@uni-potsdam.de', '_blank'))}
                                //onClick={() => closeLinkMenuAndExecuteAction(() => window.location = 'mailto:axel.wiepke@uni-potsdam.de')}
                                //onClick={() => closeLinkMenuAndExecuteAction(() => window.location.href = 'mailto:axel.wiepke@uni-potsdam.de')}
                            />
                            {/*<MenuItem*/}
                            {/*    text="Documentation 5"*/}
                            {/*    icon="share"*/}
                            {/*    onClick={() => closeLinkMenuAndExecuteAction(() => window.open('https://example.com/doc5', '_blank'))}*/}
                            {/*/>*/}
                        </Menu>
                    )}
                </div>
                {/* SETTINGS */}
                <div className="menu-container" ref={menuRef}>
                    <Button
                        icon="cog"
                        minimal={true}
                        className="settings-button"
                        onClick={toggleMenu}
                    />
                    {isMenuOpen && (
                        <Menu className="settings-menu">
                            <MenuItem text="Voreinstellungen" >
                                <MenuItem
                                    text="Load Settings"
                                    onClick={() => closeMenuAndExecuteAction(triggerLoadFile)}
                                />
                                <MenuItem
                                    text="Save Settings"
                                    onClick={() => closeMenuAndExecuteAction(saveSettings)}
                                />
                                <MenuItem
                                    text="Default Settings"
                                    onClick={() => closeMenuAndExecuteAction(resetToDefaultSettings)}
                                />
                            </MenuItem>
                            <MenuItem
                                text="Option 2"
                                onClick={() => closeMenuAndExecuteAction(() => console.log('Option 2 clicked'))}
                            />
                            <MenuItem
                                text="Option 3"
                                onClick={() => closeMenuAndExecuteAction(() => console.log('Option 3 clicked'))}
                            />
                        </Menu>
                    )}
                </div>
            </NavbarGroup>
        </Navbar>
    );
};

export default MenuBar;
