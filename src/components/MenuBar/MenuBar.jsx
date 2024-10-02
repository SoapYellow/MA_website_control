import React, { useState, useCallback } from 'react';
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

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleLinks = () => {
        setIsLinksOpen(!isLinksOpen);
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
                    text="Page 1 DEBUG"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(0)} // Switch to ConfigureSessionPage
                />
                <Button
                    text="Page 2 DEBUG"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(1)} // Switch to TeachRPage
                />
                <Button
                    text="Page 3 DEBUG"
                    minimal={false}
                    className="debug-button"
                    onClick={() => onStepChange(2)} // Switch to DashboardPage
                />

                {/* WEBSOCKET STATUS */}
                <WebsocketStatusManager />

                {/* DARKMODE */}
                <DarkModeToggle />

                {/* LINKS */}
                <div className="menu-container">
                    <Button
                        icon="document-share"
                        minimal={true}
                        className="settings-button"
                        onClick={toggleLinks}
                    />
                    {isLinksOpen && (
                        <Menu className="settings-menu">
                            <MenuItem
                                text="Documentation 1"
                                icon="share"
                                onClick={() => window.open('https://example.com/doc1', '_blank')}
                            />
                            <MenuItem
                                text="Documentation 2"
                                icon="share"
                                onClick={() => window.open('https://example.com/doc2', '_blank')}
                            />
                            <MenuItem
                                text="Documentation 3"
                                icon="share"
                                onClick={() => window.open('https://example.com/doc3', '_blank')}
                            />
                            <MenuItem
                                text="Documentation 4"
                                icon="share"
                                onClick={() => window.open('https://example.com/doc4', '_blank')}
                            />
                            <MenuItem
                                text="Documentation 5"
                                icon="share"
                                onClick={() => window.open('https://example.com/doc5', '_blank')}
                            />
                        </Menu>
                    )}
                </div>
                {/* SETTINGS */}
                <div className="menu-container">
                    <Button
                        icon="cog"
                        minimal={true}
                        className="settings-button"
                        onClick={toggleMenu}
                    />
                    {isMenuOpen && (
                        <Menu className="settings-menu">
                            <MenuItem text="Voreinstellungen" >
                                <MenuItem text="Load Settings" onClick={triggerLoadFile} />
                                <MenuItem text="Save Settings" onClick={saveSettings} />
                                <MenuItem text="Default Settings" onClick={resetToDefaultSettings} />
                            </MenuItem>
                            <MenuItem text="Option 2" />
                            <MenuItem text="Option 3" />
                        </Menu>
                    )}
                </div>
            </NavbarGroup>
        </Navbar>
    );
};

export default MenuBar;
