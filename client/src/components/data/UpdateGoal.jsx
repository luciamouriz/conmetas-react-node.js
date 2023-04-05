import axios from 'axios';


export const UpdateGoal = async (hour, name, idLTG, idGoal) => {


    const baseUrl = `http://localhost:5000/api/${idGoal.classname}/${idGoal.id}`;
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


    if (idGoal.classname === "short-goals") {
        console.log("Hora: " + hour.hour1 + " Nombre: " + name + " ID: " + idLTG)

        data = {

            "description": name,
            "start_time": hour.hour1,
            "end_time": hour.hour2,
            "ref_long_goals": idLTG

        };


        return await axios.patch(baseUrl, data, config);

    } else {
        console.log("Nombre: " + name)
        data = {

            "description": name

        };


        return await axios.patch(baseUrl, data, config)
    }


}
