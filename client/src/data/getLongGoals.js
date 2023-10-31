import { useState, useEffect } from 'react';
import axios from "../axios";
import { io } from 'socket.io-client';
import { URL, pathLongGoal } from '../generic';
const socket = io(`${URL}`);


export const getLongGoals = () => {
    const [goals, setGoals] = useState([]);
    const config = {
        headers: {
            Authorization: localStorage.getItem('token'),
        },
        withCredentials: true, // Habilita el intercambio de cookies
    };
    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
    se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get(pathLongGoal,config)
            .then(response => {/* setGoals(response.data) */
                const filteredGoals = response.data.filter((goal) => {
                    return goal.ref_user === localStorage.getItem('user_id');
                });
                setGoals(filteredGoals)
            });

        socket.on('longGoalPost', res => {
            console.log("POST LONG")
            setGoals(goals => [...goals, res]);
        });

        socket.on('longGoalPatch', updatedGoal => {
            setGoals(goals => goals.map(goal => {
                if (goal._id === updatedGoal.id) {
                    return { ...goal, description: updatedGoal.data.description };
                } else {
                    return goal;
                }
            }));
        });

        socket.on('longGoalDelete', id => {
            setGoals(goals => goals.filter(goal => goal._id !== id));
        });

        return () => {
            socket.off('shortGoalDelete');
            socket.off('shortGoalPost');
            socket.off('shortGoalPatch');

        }

    }, []);


    return goals;
}
