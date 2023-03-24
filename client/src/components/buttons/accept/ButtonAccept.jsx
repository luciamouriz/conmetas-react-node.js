
import { AddGoals } from '../../data/AddGoals';
import randomcolor from 'randomcolor';
import io from 'socket.io-client';
const socket = io('http://localhost:5000');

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




        AddGoals(date, radio, hour, name, idLTG, randomColor).then(response => {
            console.log(response.data)
            socket.emit('message', response.data); // emitir el mensaje usando el socket
        })


        closeAccept() //Al dar aceptar se cerrara la ventana 

    }


    return (
        <button onClick={handleAddGoals} className="button-accept">Aceptar</button>
    )
}
