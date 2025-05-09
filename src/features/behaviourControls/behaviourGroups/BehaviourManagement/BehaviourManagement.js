import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { ButtonGroup, Popover, Menu, MenuItem, Button } from '@blueprintjs/core';
import { emit, emitJson } from '../../../websocket/websocketSlice'

import { neutral, good, warning, bad, goodBehaviours, badBehaviours } from '../../constants'
import BehaviourButton from '../../BehaviourButton'
import { selectBehaviour, selectAskQuestionOptions, selectChattingSoundOptions } from '../../behaviourControlsSlice';

import ToggleAll from './ToggleAll'
import ContextOptions from './ContextOptions'
import SendBehaviour from './SendBehaviour'
import '../../BehaviourStyle.css'


const BehaviourManagement = () => {
    const [askQuestionDropdownOpen, setAskQuestionDropdownOpen] = useState(false);
    const [askQuestionDropdownValue, setAskQuestionDropdownValue] = useState('');
    const [isAskQuestionDropdownDisabled, setIsAskQuestionDropdownDisabled] = useState(true);
    const [chattingDropdownOpen, setChattingDropdownOpen] = useState(false);
    const [chattingDropdownValue, setChattingDropdownValue] = useState('');
    const [isChattingDropdownDisabled, setIsChattingDropdownDisabled] = useState(true);

    const [askQuestionOptions, setAskQuestionOptions] = useState([]);
    const [chattingOptions, setChattingOptions] = useState([]);
    const askQuestionsListFromRedux = useSelector(selectAskQuestionOptions);
    const chattingSoundFilesListFromRedux = useSelector(selectChattingSoundOptions);

    const currentBehaviour = useSelector(selectBehaviour);


    useEffect(() => {
        setIsAskQuestionDropdownDisabled(currentBehaviour !== 'AskQuestion');
        setIsChattingDropdownDisabled(currentBehaviour !== 'Chatting+');

        if (currentBehaviour !== 'AskQuestion') {
            setAskQuestionDropdownValue('');
        }
        if (currentBehaviour !== 'Chatting+') {
            setChattingDropdownValue('');
        }
        setAskQuestionDropdownOpen(false);
        setChattingDropdownOpen(false);
    }, [currentBehaviour]);

    useEffect(() => {
        if (askQuestionsListFromRedux && askQuestionsListFromRedux.length > 0) {
            setAskQuestionOptions(askQuestionsListFromRedux.map(q => ({ value: q, label: q })));
        } else {
            setAskQuestionOptions([]);
        }
    }, [askQuestionsListFromRedux]);

    useEffect(() => {
        if (chattingSoundFilesListFromRedux && chattingSoundFilesListFromRedux.length > 0) {
            setChattingOptions(chattingSoundFilesListFromRedux.map(file => ({ value: file, label: file })));
        } else {
            setChattingOptions([]);
        }
    }, [chattingSoundFilesListFromRedux]);

    const handleAskQuestionDropdownItemClick = (value) => {
        setAskQuestionDropdownValue(value);
        setAskQuestionDropdownOpen(false);
        console.log('AskQuestion Dropdown Value:', value);
        // Hier Logik für die Auswahl im AskQuestion-Dropdown
    };

    const handleChattingDropdownItemClick = (value) => {
        setChattingDropdownValue(value);
        setChattingDropdownOpen(false);
        console.log('Chatting Dropdown Value:', value);
        // Hier Logik für die Auswahl im Chatting+-Dropdown
    };

    return (
        <div>
            {/*<ButtonGroup className="buttonGroupContainer">*/}
            {/*    {neutral.map(b => <BehaviourButton key={b} behaviour={b} />)}*/}
            {/*</ButtonGroup>*/}
            <ButtonGroup className="buttonGroupContainer">
                {goodBehaviours.map(b => <BehaviourButton key={b} behaviour={b} />)}
            </ButtonGroup>
            <ButtonGroup className="buttonGroupContainer">
                {warning.map(b => <BehaviourButton key={b} behaviour={b} />)}
            </ButtonGroup>
            <ButtonGroup className="buttonGroupContainer">
                {bad.map(b => <BehaviourButton key={b} behaviour={b} />)}
            </ButtonGroup>
            {/*<div className="btn-group mt-2">*/}
            {/*    {goodBehaviours.map(b => <BehaviourButton key={b} behaviour={b} />)}*/}
            {/*</div>*/}
            {/*<br />*/}
            {/*<div className="btn-group mt-2">*/}
            {/*    {goodBehaviours.map(b => <BehaviourButton key={b} behaviour={b} />)}*/}
            {/*</div>*/}
            {/*<br />*/}
            {/*<div className="btn-group mt-2">*/}
            {/*    {badBehaviours.map(b => <BehaviourButton key={b} behaviour={b} />)}*/}
            {/*</div>*/}


            <div className="additionalInputContainer">
                <span>AskQuestion:</span>
                <Popover
                    isOpen={askQuestionDropdownOpen}
                    onOpen={() => setAskQuestionDropdownOpen(true)}
                    onClose={() => setAskQuestionDropdownOpen(false)}
                    disabled={isAskQuestionDropdownDisabled}
                    content={
                        <Menu>
                            {askQuestionOptions.map((option) => (
                                <MenuItem key={option.value} text={option.label} onClick={() => handleAskQuestionDropdownItemClick(option.value)} />
                            ))}
                        </Menu>
                    }
                    placement="bottom-start"
                >
                    <Button
                        text={askQuestionDropdownValue || "Select..."}
                        rightIcon="caret-down"
                        disabled={isAskQuestionDropdownDisabled}
                    />
                </Popover>
                <span>Chatting+:</span>
                <Popover
                    isOpen={chattingDropdownOpen}
                    onOpen={() => setChattingDropdownOpen(true)}
                    onClose={() => setChattingDropdownOpen(false)}
                    disabled={isChattingDropdownDisabled}
                    content={
                        <Menu>
                            {chattingOptions.map((option) => (
                                <MenuItem key={option.value} text={option.label} onClick={() => handleChattingDropdownItemClick(option.value)} />
                            ))}
                        </Menu>
                    }
                    placement="bottom-start"
                >
                    <Button
                        text={chattingDropdownValue || "Select..."}
                        rightIcon="caret-down"
                        disabled={isChattingDropdownDisabled}
                    />
                </Popover>
            </div>
            <div className="bottomRow">
                <div className="actionDetailsLeft">
                    <span>Action Details</span>
                    <ToggleAll />
                </div>
                <SendBehaviour />
            </div>
            <ContextOptions />
        </div>
    )
}

export default BehaviourManagement
