
import { AddGoals } from '../../data/AddGoals';
import { UpdateGoal } from '../../data/UpdateGoal';
import { randomColor } from "../../../constants";
import { PrimaryButton } from '../PrimaryButton';

export const ButtonAcceptGoals = ({ date, radio, hour, name, idLTG, setValidation, closeAccept, createOrUpdate }) => {

    const handleAddGoals = () => {

        //Validaciones 
        if (idLTG == "") {
            setValidation("*Tienes que añadirle una meta final a esta meta corta");
        } else if (radio == "c" && name == "") {
            setValidation("*Falta descripción");
        } else if (radio == "l" && name == "") {
            setValidation("*Falta descripción");
        } else if (hour != undefined && hour.hour1 == "" && hour.hour2 != "") {
            setValidation("*La hora de inicio tiene que completarse");

        } else {

            createOrUpdate.methods === "POST" ?
                AddGoals(date, radio, hour, name, idLTG, randomColor)
                : UpdateGoal(hour, name, idLTG, createOrUpdate.idGoal)
            closeAccept() //Al dar aceptar se cerrara la ventana 

        }
    }

    return (

        <PrimaryButton handleClick={handleAddGoals} name={"Aceptar"}/>

    )
}
