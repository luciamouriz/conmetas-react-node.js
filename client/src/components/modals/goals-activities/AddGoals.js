
import axios from "../../../axios";
import { pathActivities } from "../../../generic";
import { addApi } from "../../../data/addApi"


export const addGoals = (dataGoal, dataActivity, url) => {

   
    addApi(dataGoal, url).then((res) => {
        dataActivity.map((activity) => {
            const formData = new FormData();
            //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
            formData.append('file', activity.file);

            axios.post('file/upload', formData).then((response) => {
                console.log(response.data.id)
                //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                activity.ref_goal = res.data;
                //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                activity.ref_file = response.data.id;
                activity.date = dataGoal.date;
                addApi(activity, pathActivities)
            });
        })

    })
}



