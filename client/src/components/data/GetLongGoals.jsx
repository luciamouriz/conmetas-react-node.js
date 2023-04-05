import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');

export const GetLongGoals = () => {
    const [goals, setGoals] = useState([]);

    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
    se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get('http://localhost:5000/api/long-goals')
            .then(response => setGoals(response.data));

        socket.on('longGoalPost', res => {
            setGoals(goals => [...goals, res]);
        });

        socket.on('longGoalPatch', updatedGoal => {
            
            setGoals(goals => goals.map(goal => {
                console.log(goal._id +" update: "+updatedGoal.id)
                if (goal._id === updatedGoal.id) {
                    console.log(updatedGoal.data)
                    return updatedGoal.data;
                } else {
                    return goal;
                }
            }));
        });

        socket.on('longGoalDelete', id => {
            console.log("long: " + goals.filter(goal => goal._id !== id))
            setGoals(goals => goals.filter(goal => goal._id !== id));
        });

        return () => {
            socket.off('shortGoalDelete');
            socket.off('longGoalPost');
            socket.off('longGoalPatch');

        }

    }, []);


    return goals;
}
