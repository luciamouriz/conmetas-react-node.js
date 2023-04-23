
import { addApi } from "../../../data/addApi";
import { updateApi } from "../../../data/updateApi";
import { PrimaryButton } from '../PrimaryButton';
import { useContext } from "react";
import { UserContext } from "../../UserContext"
import randomcolor from 'randomcolor';

export const ButtonAcceptGoals = ({ date, radio, hour, name, idLTG, setValidation, closeAccept, createOrUpdate }) => {

    const { userId } = useContext(UserContext);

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

            let data = {};
            let path = '';

            const randomColor = randomcolor({
                luminosity: 'light',
                hue: 'random'
            });

            if (createOrUpdate.methods === "POST") {
                if (radio === "c") {
                    path = "short-goals"
                    data = {

                        "description": name,
                        "date": date,
                        "start_time": hour.hour1,
                        "end_time": hour.hour2,
                        "radio": radio,
                        "ref_long_goals": idLTG,
                        "ref_user": userId

                    };
                } else {
                    path = "long-goals"
                    data = {

                        "description": name,
                        "date": date,
                        "color": randomColor,
                        "ref_user": userId

                    };
                }

                addApi(data, path);

            } else {

                if (radio === "c") {
                    path = "short-goals"
                    data = {

                        "description": name,
                        "start_time": hour.hour1,
                        "end_time": hour.hour2,
                        "ref_long_goals": idLTG

                    };

                } else {
                    path = "long-goals"
                    data = {

                        "description": name

                    };
                }
                updateApi(data, path, createOrUpdate.idGoal.id);
            }

            closeAccept() //Al dar aceptar se cerrara la ventana 

        }
    }

    return (

        <PrimaryButton handleClick={handleAddGoals} name={"Aceptar"} />

    )
}
