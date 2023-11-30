import React, {useState} from 'react'
import {useTimer} from "react-timer-hook";
import {emitJson} from "../../websocket/websocketSlice";

let expireTimestamp = new Date()

const Timer = () => {
    const [resetHours, SetHours] = useState(0)
    const [resetMinutes, SetMinutes] = useState(10)
    const [resetSeconds, SetSeconds] = useState(0)

    let RestartTimer = () => {
        let timer = new Date()
        timer.setSeconds(timer.getSeconds() + totalSeconds)
        restart(timer)
        if (!isRunning)
            pause()
    }
    
    let SetExpiryTimestamp = () => {
        expireTimestamp = new Date()
        expireTimestamp.setSeconds(expireTimestamp.getSeconds() + totalSeconds)
    }
    let SetTime = (event, func) => {
        func(Math.max(parseInt(event.target.value), 0))
    }

    let OnTimerExpired = () => {
        emitJson("playSound", {sound: "chime"})
    }

    let totalSeconds = resetHours * 3600 + resetMinutes * 60 + resetSeconds
    SetExpiryTimestamp()

    let {
        seconds, minutes, hours, isRunning, pause, resume, restart,
    } = useTimer({expiryTimestamp: expireTimestamp, onExpire: OnTimerExpired, autoStart: false});

    return (<div>
        <div className="h4 alert alert-info text-center mt-3 mb-0 pt-1 pb-1">
            <span>{String(hours).padStart(2, '0')}</span>
            :
            <span>{String(minutes).padStart(2, '0')}</span>
            :
            <span>{String(seconds).padStart(2, '0')}</span>
        </div>
        <div className="btn-group px-0 py-0" style={{width: "100%"}}>
            <button className="btn btn-dark" style={{flex: 0.5}} onClick={isRunning ? pause : resume}>
                {isRunning ? 'Pause' : 'Start'}
            </button>
            <button className="btn btn-dark" style={{flex: 0.5}} onClick={RestartTimer}>
                Reset
            </button>
        </div>
        <div className="h5 pb-5">
            <label>Reset Time:&nbsp;</label>
            <span className="h6">
                    <input type="number" style={{width: "3em"}} value={resetHours}
                           onChange={(event) => SetTime(event, SetHours)}/>&nbsp;h&nbsp;:&nbsp;
                </span>
            <span className="h6">
                <input type="number" style={{width: "3em"}} value={resetMinutes}
                       onChange={(event) => SetTime(event, SetMinutes)}/>&nbsp;m&nbsp;:&nbsp;
            </span>
            <span className="h6">
                <input type="number" style={{width: "3em"}} value={resetSeconds}
                       onChange={(event) => SetTime(event, SetSeconds)}/>&nbsp;s
            </span>
        </div>

    </div>);
};

export default Timer;