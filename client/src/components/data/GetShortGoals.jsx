import { useState, useEffect } from 'react';
import axios from 'axios';


export const GetShortGoals = () => {
    const [shortGoals, setShortGoals] = useState([]);

    /*Envolvemos la llamada GET dentro de un useEffect para que cuando añadamos con el boton Aceptar 
        se actualize directamente en pantalla*/
    useEffect(() => {
        axios.get('http://localhost:5000/api/short-goals')
            .then(response => setShortGoals(response.data));
    }, []);

    return shortGoals;
}
