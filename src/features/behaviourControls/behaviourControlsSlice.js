import { createSlice } from '@reduxjs/toolkit'
import { emit } from '../websocket/websocketSlice'

const behaviourControlsSlice = createSlice({
    name: "behaviourControls",

    initialState: {
        group: "behaviour",
        behaviour: undefined,
        type: undefined,
        theme: undefined,
        impulse: undefined,
        skipIntro: false,
        impulseButtonTexts: [],
        context: { askQuestion: {} },
        askQuestionOptions: [],
        chattingSoundOptions: []
    },

    reducers: {
        /**
         * Switches to the desired behaviour group.
         * @param {*} state 
         * @param {*} action payload is the desired group name
         */
        setGroup: (state, action) => ({ ...state, group: action.payload }),

        /**
         * Switches to the desired behaviour depending on type.
         * @param {*} state 
         * @param {*} action payload contains behaviour and it's type
         */
        setBehaviour: (state, action) => {
            let { behaviour, type } = action.payload

            switch (type) {
                case "theme":
                    emit({
                        type: 'themeChange',
                        theme: behaviour,
                        skip: state.skipIntro,
                    })
                    return { ...state, theme: behaviour }

                case "impulse":
                    emit({
                        type: 'impulseGiven',
                        impulse: behaviour,
                        students: action.payload.students.map(student => student.id),
                    });
                    return { ...state, impulse: behaviour };
                default:
                    return { ...state, behaviour, type }
            }
        },

        /**
         * Toggles intro option.
         * @param {*} state
         */
        toggleIntro: (state) => ({ ...state, skipIntro: !state.skipIntro }),

        setImpulseButtonText: (state, action) => ({ ...state, impulseButtonTexts: action.payload }),

        setContext: (state, action) => {
            let context = state.context[action.payload.context]
            context[action.payload.key] = action.payload.value
        },

        setAskQuestions: (state, action) => {
            state.askQuestionOptions = action.payload;
        },
        setChattingSoundFiles: (state, action) => {
            state.chattingSoundOptions = action.payload;
        }
    }
});

// Request questions from Unity
export const requestAskQuestions = () => {
    console.log('ABC Requesting questions for AskQuestion from Unity...');
/*    emit('requestAskQuestions');*/
    emit({ type: 'requestAskQuestions' })
};

// Request chatting sound files from Unity
export const requestChattingSoundFiles = () => {
    console.log('ABC Requesting soundfiles for chatting+ from Unity...');
    /*emit('requestChattingSoundFiles');*/
    emit({ type: 'requestChattingSoundFiles' })
};

export const { setGroup, setBehaviour, toggleIntro, setImpulseButtonText, setContext } = behaviourControlsSlice.actions

/** Removes behaviour and type from the selection state. */
export const unsetBehaviour = () => setBehaviour({ behaviour: undefined, type: undefined })

export const selectCurrentGroup = state => state.behaviourControls.group
export const selectBehaviour = state => state.behaviourControls.behaviour
export const selectTheme = state => state.behaviourControls.theme
export const selectImpulse = state => state.behaviourControls.impulse
export const selectType = state => state.behaviourControls.type
export const selectSkipIntro = state => state.behaviourControls.skipIntro
export const selectImpulseButtonTexts = state => state.behaviourControls.impulseButtonTexts
export const selectContext = context => state => state.behaviourControls.context[context]

export const { setAskQuestions, setChattingSoundFiles } = behaviourControlsSlice.actions;
export const selectAskQuestionOptions = (state) => state.behaviourControls.askQuestionOptions;
export const selectChattingSoundOptions = (state) => state.behaviourControls.chattingSoundOptions;

export default behaviourControlsSlice.reducer
