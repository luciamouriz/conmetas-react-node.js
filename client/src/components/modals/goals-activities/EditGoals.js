import axios from "../../../axios";
import { pathActivities } from "../../../constants";
import { addApi } from "../../../data/addApi";
import { updateApi } from "../../../data/updateApi"

export const EditGoals = (dataGoal, dataActivity, url, idGoal) => {


    updateApi(dataGoal, url, idGoal).then((res) => {
        dataActivity.map((activity) => {
            if (activity.id) {
                updateApi(activity, pathActivities, activity.id)
            } else {
                const formData = new FormData();
                //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
                formData.append('file', activity.filename);

                axios.post('file/upload', formData).then((response) => {
                    //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                    activity.ref_goal = idGoal;
                    //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                    activity.filename = response.data.filename;
                    activity.date = res.data.date;
                    console.log(activity)
                    addApi(activity, pathActivities)
                });
            }
        })

    })
}
