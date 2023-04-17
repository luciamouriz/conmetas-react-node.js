import { useState, useEffect } from 'react';
import axios from "../axios";
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');
import { useContext } from "react"
import { UserContext } from "../components/UserContext"

export const getLongGoals = () => {
    const [goals, setGoals] = useState([]);
    const { userId } = useContext(UserContext);
    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
    se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get('long-goals')
            .then(response => {
                const filteredGoals = response.data.filter((goal) => {
                   /*  return goal.ref_user === userId; */
                   console.log(userId)
                 /*   console.log(goal.ref_user) */
                  });
                console.log(filteredGoals)
                setGoals(filteredGoals)
            
            });

        socket.on('longGoalPost', res => {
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
            socket.off('longGoalPost');
            socket.off('shortGoalPatch');

        }

    }, []);


    return goals;
}
