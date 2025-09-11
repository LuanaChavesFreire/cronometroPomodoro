import { useState } from "react";
import { Timer } from "react-native-stopwatch-timer";
import { enviarNotificacao } from "../notificacoes/notificacao"; 

export function usePomodoro() {
  const tempoTrabalho = 25 * 60 * 1000;
  const tempoDescanso = 5 * 60 * 1000;
  const [duration, setDuration] = useState(tempoTrabalho);
  const [timerStart, setTimerStart] = useState(false);
  const [timerReset, setTimerReset] = useState(false);
  const [isWorkTimer, setIsWorkTimer] = useState(true);
  //adiciona um estado para controlar se a notificação já foi enviada
  const [hasNotified, setHasNotified] = useState(false); 

    const handleFinish = () => {
        if (isWorkTimer) { 
            enviarNotificacao("Momento de foco acabou!", "Hora sua pausa de 5 minutos!");
            setDuration(tempoDescanso);
            setIsWorkTimer(false);
        } 
        else { 
            enviarNotificacao("Pausa Encerrada!", "Hora de voltar pro trabalho!");
            setDuration(tempoTrabalho);
            setIsWorkTimer(true);
        }
        
        // As ações de reset do timer
        setTimerReset(true);
        setTimeout(() => {
            setTimerReset(false);
            // Inicia o próximo timer automaticamente
            setTimerStart(true);
        }, 100);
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
    start: () => {
        setTimerStart(true);
        enviarNotificacao("Timer Iniciado!", isWorkTimer ? "Seu ciclo de foco começou." : "Sua pausa começou.");
        setHasNotified(false); //zera o sinalizador para o novo ciclo
    },
    stop: () => {
        setTimerStart(false);
        setTimerReset(true);
        setTimeout(() => setTimerReset(false), 100);
        setDuration(tempoTrabalho);
        setIsWorkTimer(true);
    },
  };
}