import { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
const socket = io('http://localhost:5000');

export const GetGoals = (id, name) => {
    const [goals, setGoals] = useState([]);

    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
        se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get(`http://localhost:5000/api/${name}/${id}`)
            .then(response => setGoals(response.data));

        socket.on('messageResponse', res => {
            setGoals(goals => [...goals, res]);
        });

        socket.on('goalDelete', id => {
            setGoals(goals => goals.filter(meta => meta.id !== id));
        });

        return () => {
            socket.off('messageResponse');
            socket.off('goalDelete');
        }
    }, []);


    return goals;
}
