import { useState } from "react";
import { Timer } from "react-native-stopwatch-timer";

export function usePomodoro() {
    const tempoTrabalho = 25 * 60 * 1000;
    const tempoDescanso = 5 * 60 * 1000;

    const [duration, setDuration] = useState(tempoTrabalho);
    const [timerStart, setTimerStart] = useState(false);
    const [timerReset, setTimerReset] = useState(false);

    const handleFinish = () => {
        if (duration === tempoTrabalho) {// cabo os 30 vai para 5
            setDuration(tempoDescanso);
            setTimerReset(true);
            setTimeout(() => {
                setTimerReset(false);
                setTimerStart(true);
            }, 100);
        } 
        else {// cabo os 5
            console.log("Ciclo completo!");
            setTimerStart(false);
            setDuration(tempoTrabalho); // volta para 30 pro próximo ciclo
            setTimerReset(true);
            setTimeout(() => setTimerReset(false), 100);
        }
    };

    const Cronometro = () => (
        <Timer
        totalDuration={duration}
        start={timerStart}
        reset={timerReset}
        handleFinish={handleFinish}
        options={{
            container: { backgroundColor: "transparent" },
            text: { fontSize: 75, color: "#963f2e", fontWeight: "bold" },
        }}
        />
    );

    return {
        Cronometro,
        start: () => setTimerStart(true),
        stop: () => {
            setTimerStart(false);
            setTimerReset(true);
            setTimeout(() => setTimerReset(false), 100);
            setDuration(tempoTrabalho);
        },
    };
}
