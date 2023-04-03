
import { AddGoals } from '../../data/AddGoals';
import randomcolor from 'randomcolor';
import io from 'socket.io-client';
import { GetOneGoal } from '../../data/GetOneGoal';
import { useEffect, useState } from 'react';
const socket = io('http://localhost:5000');

export const ButtonAccept = ({ date, radio, hour, name, idLTG, setValidation, closeAccept }) => {


    const [longGoal, setLongGoal] = useState(null);

    /**
     * Controlamos que la meta a corto plazo no supere la fecha de la meta a largo plazo.
     * Asi que si cambia el id de meta a largo plazo en el combobox lo va a coger el useEffect
     */
    useEffect(() => {
        idLTG && GetOneGoal(idLTG,"long-goals").then(response => setLongGoal(response.data));
    }, [idLTG]);


    const handleAddGoals = () => {

        //Validaciones 
        if (idLTG == "") {
            setValidation("*Tienes que añadirle una meta final a esta meta corta");
        } else if (radio == "c" && date > longGoal.date) {
            setValidation("*La meta corta tiene una fecha posterior a la fecha de su meta final");
        } else if (radio == "c" && name == "") {
            setValidation("*Falta descripción");
        } else if (radio == "l" && name == "") {
            setValidation("*Falta descripción");
        } else if (hour != undefined && hour.hour1 == "" && hour.hour2 != "") {
            setValidation("*La hora de inicio tiene que completarse");

        } else {

            const randomColor = randomcolor({
                luminosity: 'light',
                hue: 'random'
            });


            AddGoals(date, radio, hour, name, idLTG, randomColor)/* .then(response => {
                console.log(response.data)
                socket.emit('message', response.data); // emitir el mensaje usando el socket
            }) */

            closeAccept() //Al dar aceptar se cerrara la ventana 

        }
    }


    return (

        <button onClick={handleAddGoals} className="button-accept">Aceptar</button>

    )
}
