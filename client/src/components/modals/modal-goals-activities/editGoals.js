import axios from "../../../axios";
import { pathActivities } from "../../../generic";
import { addApi } from "../../../data/addApi";
import { updateApi } from "../../../data/updateApi"
import { deleteApi } from "../../../data/deleteApi";


export const editGoals = (dataGoal, dataActivity, url, idGoal) => {


    updateApi(dataGoal, url, idGoal).then((res) => {
        dataActivity.map((activity) => {
            //Si el ID no existe añadiremos la actividad en vez de actualizarla
            if (activity.id) {
                /**
                 * Si hemos añadido un archivo, borramos primero el fichero para crear uno nuevo con los campos indicados
                 * Sino solo se actualiza la actividad
                 */
                if (activity.file !== undefined) {
                    
                    try {
                        const response = deleteApi("file/upload", activity.ref_file)
                        return response.data
                    } catch (error) {
                        const formData = new FormData();
                        formData.append('file', activity.file);

                        axios.post('file/upload', formData).then((response) => {
                            activity.ref_goal = idGoal;
                            activity.ref_file = response.data.id; //Añadimos el id generado al añadir el archivo
                            activity.date = res.data.date;
                            updateApi(activity, pathActivities, activity.id)
                        });
                    }

                } else {
                    updateApi(activity, pathActivities, activity.id)

                }


            } else if (activity.file) { //Si tiene un archivo haremos esto y si no...

                const formData = new FormData();
                formData.append('file', activity.file);

                axios.post('file/upload', formData).then((response) => {
                    activity.ref_goal = idGoal;
                    activity.ref_file = response.data.id; //Añadimos el id generado al añadir el archivo
                    activity.date = res.data.date;
                    addApi(activity, pathActivities)
                });

            } else {
                activity.date = res.data.date;
                activity.ref_goal = idGoal;
                addApi(activity, pathActivities)
            }
        })

    })
}
