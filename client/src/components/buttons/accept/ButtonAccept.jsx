
import { AddGoals } from '../../data/AddGoals';
import randomcolor from 'randomcolor';

export const ButtonAccept = ({ date, radio, hour, name, idLTG, closeAccept }) => {

    const handleAddGoals = () => {

        if (radio == "l" && name == "") {
            return
        }

        if (hour != undefined) {
            if (hour.hour1 == "" && hour.hour2 != "" || name == "" || idLTG == "") {
                return
            }
        }

        const randomColor = randomcolor({
            luminosity: 'light',
            hue: 'random'
        });


        AddGoals(date, radio, hour, name, idLTG, randomColor)
       // closeAccept() //Al dar aceptar se cerrara la ventana

    }


    return (
        <button onClick={handleAddGoals} className="button-accept">Aceptar</button>
    )
}
