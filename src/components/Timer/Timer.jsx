import { useEffect, useRef, useState } from "react";
import "./Timer.css";

const InputTimer = ({ time, handleInput, handleStart }) => {
    return (
        <div className="input-container">
            <div className="input-box">
                <input
                    value={time.hours}
                    onChange={handleInput}
                    min="0"
                    id="hours" type="number" placeholder="HH" />
                <input
                    value={time.minutes}
                    onChange={handleInput}
                    min="0"
                    max="59"
                    id="minutes" type="number" placeholder="MM" />
                <input
                    value={time.seconds}
                    onChange={handleInput}
                    min="0"
                    max="59"
                    id="seconds" type="number" placeholder="SS" />
            </div>
            <button onClick={handleStart} className="timer-button">
                Start
            </button>
        </div>
    )
}

const ShowTimer = ({ time, isPaused, handlePause, handleResume, handleReset }) => {
    const format = (val) => (val < 10 ? `0${val}` : val);
    return (
        <div className="show-container">
            <div className="timer-box">
                <div>{format(time.hours)}</div>
                <span>:</span>
                <div>{format(time.minutes)}</div>
                <span>:</span>
                <div>{format(time.seconds)}</div>
            </div>
            <div className="action-box">
                {
                    !isPaused ?
                        <button onClick={handlePause} className="timer-button">Pause</button>
                        :
                        <button onClick={handleResume} className="timer-button">Resume</button>
                }
                <button onClick={handleReset} className="timer-button">Reset</button>
            </div>
        </div>
    )
}


export default function Timer() {
    const [isStarted, setIsStarted] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [time, setTime] = useState({ hours: 10, minutes: 0, seconds: 0 })

    const intervalRef = useRef(null);


    // const handleInput = (e) => {
    //     const { id, value } = e.target;
    //     const num = Math.max(0, parseInt(value) || 0);
    //     setTime((prev) => ({ ...prev, [id]: num }))
    // }
    const handleInput = (e) => {
        const { id, value } = e.target;

        // Prevent empty string crash
        if (value === "") {
            setTime((prev) => ({ ...prev, [id]: "" }));
            return;
        }

        let num = parseInt(value);

        if (isNaN(num) || num < 0) num = 0;

        // Validation for minutes & seconds
        if ((id === "minutes" || id === "seconds") && num > 59) {
            num = 59;
        }

        setTime((prev) => ({
            ...prev,
            [id]: num
        }));
    };


    const handleStart = () => {
        const totalSeconds = time.hours * 3600 + time.minutes * 60 + time.seconds;

        if (totalSeconds <= 0) {
            alert("Please Enter valid time");
            return;
        }
        setIsStarted(true);
    }

    const handlePause = () => {
        clearInterval(intervalRef.current);
        setIsPaused(true);
    }

    const handleResume = () => {
        setIsPaused(false);
    }

    const handleReset = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = null;

        setIsStarted(false);
        setIsPaused(false);
        setTime({ hours: 0, minutes: 0, seconds: 0 })
    }


    useEffect(() => {
        if (!isStarted || isPaused) return;

        intervalRef.current = setInterval(() => {
            setTime((prev) => {
                const total = prev.hours * 3600 + prev.minutes * 60 + prev.seconds;

                // termination case
                if (total <= 1) {
                    clearInterval(intervalRef.current);
                    alert("Time Up!");
                    return { hours: 0, minutes: 0, seconds: 0 }
                }

                const newTotal = total - 1;

                return {
                    hours: Math.floor(newTotal / 3600),
                    minutes: Math.floor((newTotal % 3600) / 60),
                    seconds: newTotal % 60
                };
            })
        }, 1000);

        return () => clearInterval(intervalRef);

    }, [isStarted, isPaused])

    return (
        <div className="timerbody">
            <h1>CountDown Timer</h1>
            {!isStarted ? <InputTimer time={time} handleInput={handleInput} handleStart={handleStart} />
                :
                <ShowTimer time={time} isPaused={isPaused} handlePause={handlePause} handleResume={handleResume} handleReset={handleReset} />}
        </div>
    )
}