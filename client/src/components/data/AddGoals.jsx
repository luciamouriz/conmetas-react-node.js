import axios from 'axios';



export const AddGoals = async (date, radio, hour, name, idLTG, color) => {


    const baseUrl = 'http://localhost:5000/api/';
    const restPath = 'short-goals';
    const restPath2 = 'long-goals';
    const username = 'lucia';
    const password = 'conmetas';
    let data = {};


    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
        auth: {
            username: username,
            password: password
        }
    };


    if (radio == "c") {
        console.log("Fecha: " + date + " Radio: " + radio + " Hora: " + hour.hour1 + " Nombre: " + name + " ID: " + idLTG)

        data = {

            "description": name,
            "date": date,
            "start_time": hour.hour1,
            "end_time": hour.hour2,
            "radio": radio,
            "idLongGoals": idLTG

        };


        // return await axios.post(baseUrl + restPath, data, config)
        return await axios.post(baseUrl + restPath, data, config);

    } else {
        console.log("Fecha: " + date +  " Nombre: " + name)
        data = {
            
            "description": name,
            "date": date,
            "color": color

        };

        return await axios.post(baseUrl + restPath2, data, config)
    }


}
