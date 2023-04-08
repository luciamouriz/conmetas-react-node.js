
import { AddGoals } from '../../data/AddGoals';
import randomcolor from 'randomcolor';
import { GetOneGoal } from '../../data/GetOneGoal';
import { useEffect, useState } from 'react';
import { UpdateGoal } from '../../data/UpdateGoal';

export const ButtonAccept = ({ date, radio, hour, name, idLTG, setValidation, closeAccept, createOrUpdate }) => {


    const [longGoal, setLongGoal] = useState(null);
    /**
     * Controlamos que la meta a corto plazo no supere la fecha de la meta a largo plazo.
     * Asi que si cambia el id de meta a largo plazo en el combobox lo va a coger el useEffect
     */
    useEffect(() => {
        idLTG && GetOneGoal(idLTG, "long-goals").then(response => setLongGoal(response.data));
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


            createOrUpdate.methods === "POST" ?
                AddGoals(date, radio, hour, name, idLTG, randomColor)
                : UpdateGoal(hour, name, idLTG, createOrUpdate.idGoal)
            closeAccept() //Al dar aceptar se cerrara la ventana 

        }
    }


    return (

        <button onClick={handleAddGoals} className="button-accept">Aceptar</button>

    )
}
