import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');

export const GetShortGoals = () => {
    const [goals, setGoals] = useState([]);

    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
        se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get('http://localhost:5000/api/short-goals')
            .then(response => setGoals(response.data));

        socket.on('shortGoalPost', res => {
            setGoals(goals => [...goals, res]);
        });

        socket.on('shortGoalPatch', updatedGoal => {
            setGoals(goals => goals.map(goal => {
                if (goal._id === updatedGoal.id) {
                    return {
                        ...goal,
                        description: updatedGoal.data.description,
                        start_time: updatedGoal.data.start_time,
                        end_time: updatedGoal.data.end_time,
                        ref_long_goals: updatedGoal.data.ref_long_goals
                    };
                } else {
                    return goal;
                }
            }));
        });

        socket.on('shortGoalDelete', id => {
            setGoals(goals => goals.filter(meta => meta._id !== id));
        });

        return () => {
            socket.off('longGoalDelete');
            socket.off('shortGoalPost');
            socket.off('shortGoalPatch');

        }

    }, []);


    return goals;
}
