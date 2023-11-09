
import axios from "../../../axios";
import { pathActivities } from "../../../generic";
import { addApi } from "../../../data/addApi"


export const addGoals = (dataGoal, dataActivity, url) => {


    addApi(dataGoal, url).then((res) => {
        dataActivity.map((activity) => {
            if (activity.file) {
                const formData = new FormData();
                formData.append('file', activity.file);

                axios.post('file/upload', formData).then((response) => {
                    activity.ref_goal = res.data; //Id de la meta
                    activity.ref_file = response.data.id; //Añadimos el id generado al añadir el archivo
                    activity.date = dataGoal.date;
                    addApi(activity, pathActivities)
                });
            } else {
                activity.date = dataGoal.date;
                activity.ref_goal = res.data;
                addApi(activity, pathActivities)
            }

        })

    })
}



