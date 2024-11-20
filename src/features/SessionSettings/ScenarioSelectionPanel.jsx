import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectImages, selectCurrentSlideIndex, setCurrentSlide } from '../ConfigurationContent/ConfigurePresentationSlice';
import { useContentIsActive } from '../../components/FeatureCard/ContentIsActiveContext';
import { Button, Icon } from '@blueprintjs/core';
import { emitJson, emitMsg } from '../websocket/websocketSlice'
import './ScenarioSelectionPanel.css';

const ScenarioSelectionPanel = () => {

};

export default ScenarioSelectionPanel;