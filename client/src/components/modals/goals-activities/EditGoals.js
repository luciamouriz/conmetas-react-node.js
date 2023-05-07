import axios from "../../../axios";
import { updateApi } from "../../../data/updateApi"

export const EditGoals = (dataGoal, dataActivity, url, idGoal) => {

    console.log(dataGoal)
    updateApi(dataGoal, url, idGoal).then((res) => {
 
        dataActivity.map((activity) => {
            updateApi(activity, "activities", idGoal)
            
            /* const formData = new FormData();
            //cuando seleccionamos un archivo pasamos el file y luego abajo se cambia el filename por el nombre + extension del archivo
            formData.append('file', activity.filename);

            axios.post('file/upload', formData).then((response) => {
                console.log(res.data)
                //Obtenemos el filename al añadir un archivo en uploads.file e inmediatamente el servidor nos devuelve ese filename para poder añadirlo
                activity.filename = response.data.filename;
                console.log(activity)
                updateApi(activity, "activities", idGoal)
            }); */
        })

    })
}
