import { useState, useEffect } from 'react';
import axios from "../axios";
import { io } from 'socket.io-client';
import { URL, pathShortGoal } from '../generic';
const socket = io(`${URL}`);

export const getShortGoals = () => {

    const [goals, setGoals] = useState([]);
    const user_id = localStorage.getItem('user_id');
    const config = {
        headers: {
            Authorization: localStorage.getItem('token'),
        },
        withCredentials: true, // Habilita el intercambio de cookies
    };
    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
        se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get(pathShortGoal,config)
            .then(response => {/* setGoals(response.data) */
                const filteredGoals = response.data.filter((goal) => {
                    return goal.ref_user === localStorage.getItem('user_id');
                });

                setGoals(filteredGoals)

            });
        socket.on('shortGoalPost', res => {
            console.log("POST SHORT")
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
            socket.off('longGoalPost');
            socket.off('longGoalDelete');
            socket.off('longGoalPatch');

        }

    }, []);


    return goals;
}
