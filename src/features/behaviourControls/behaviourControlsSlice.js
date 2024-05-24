import { createSlice } from '@reduxjs/toolkit'
import { emit } from '../websocket/websocketSlice'
import { defaultAnimationList } from './constants';

const behaviourControlsSlice = createSlice({
    name: "behaviourControls",

    initialState: {
        group: "behaviour",
        behaviour: undefined,
        type: undefined,
        theme: undefined,
        impulse: undefined,
        skipIntro: false,
        activateGlobalKnowledge: false,
        context: { askQuestion: {} },
        animationButtons: [...defaultAnimationList] // default animations should always be available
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
                        globalKnowledge: state.activateGlobalKnowledge
                    })
                    return { ...state, theme: behaviour }

                case "impulse":
                    emit({
                        type: 'impulseGiven',
                        impulse: behaviour,
                        students: action.payload.students.map(student => student.id)
                    })

                    return { ...state, impulse: behaviour }

                default:
                    return { ...state, behaviour, type }
            }
        },

        /**
         * Toggles intro option.
         * @param {*} state
         */
        toggleIntro: (state) => ({ ...state, skipIntro: !state.skipIntro }),

        toggleGlobalKnowledge: (state) => ({ ...state, activateGlobalKnowledge: !state.activateGlobalKnowledge }),

        setContext: (state, action) => {
            let context = state.context[action.payload.context]
            context[action.payload.key] = action.payload.value
        },

        /**
         * Changes the animation buttons.
         * @param {*} state
         * @param {*} action payload contains the new animation buttons
         */
        changeAnimationButtons: (state, action) => {
            console.log("Received animations from theme: ", action.payload);
            // this seems to be the way to merge those 2 lists in javascript
            return { ...state, animationButtons: [...defaultAnimationList, ...action.payload] };
        }
    }
})

export const { setGroup, setBehaviour, toggleIntro, toggleGlobalKnowledge, setContext, changeAnimationButtons } = behaviourControlsSlice.actions

/** Removes behaviour and type from the selection state. */
export const unsetBehaviour = () => setBehaviour({ behaviour: undefined, type: undefined })

export const selectCurrentGroup = state => state.behaviourControls.group
export const selectBehaviour = state => state.behaviourControls.behaviour
export const selectTheme = state => state.behaviourControls.theme
export const selectImpulse = state => state.behaviourControls.impulse
export const selectType = state => state.behaviourControls.type
export const selectSkipIntro = state => state.behaviourControls.skipIntro
export const selectActivateGlobalKnowledge = state => state.behaviourControls.activateGlobalKnowledge
export const selectContext = context => state => state.behaviourControls.context[context]
export const selectAnimationButtons = state => state.behaviourControls.animationButtons;

export default behaviourControlsSlice.reducer
