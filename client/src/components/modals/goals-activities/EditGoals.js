import axios from "../../../axios";
import { pathActivities } from "../../../generic";
import { addApi } from "../../../data/addApi";
import { updateApi } from "../../../data/updateApi"
import { deleteApi } from "../../../data/deleteApi";


export const editGoals = (dataGoal, dataActivity, url, idGoal) => {


    updateApi(dataGoal, url, idGoal).then((res) => {
        dataActivity.map((activity) => {

            if (activity.id) { //Si el ID no existe añadiremos la actividad en vez de actualizarla
                if (activity.file != undefined) {
                    try {
                        const response = deleteApi("file/upload", activity.ref_file)
                        return response.data
                    } catch (error) {
                        const formData = new FormData();
                        //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
                        formData.append('file', activity.file);
                        axios.post('file/upload', formData).then((response) => {
                            //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                            activity.ref_goal = idGoal;
                            //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                            activity.ref_file = response.data.id;
                            activity.date = res.data.date;
                            updateApi(activity, pathActivities, activity.id)
                        });
                    }

                } else {
                    updateApi(activity, pathActivities, activity.id)

                }


            } else {
                const formData = new FormData();
                //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
                formData.append('file', activity.file);

                axios.post('file/upload', formData).then((response) => {
                    //Obtenemos el _id al añadir la meta en short_goals para luego añadirle ese mismo _id a ref_short_goals
                    activity.ref_goal = idGoal;
                    //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                    activity.ref_file = response.data.id;
                    activity.date = res.data.date;
                    addApi(activity, pathActivities)
                });
            }
        })

    })
}
