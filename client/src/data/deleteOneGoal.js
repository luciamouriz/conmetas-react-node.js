import axios from "../axios";
import { pathLongGoal, pathShortGoal } from "../constants";

export const deleteOneGoal = (id, name, shortGoals) => {

    if (name === pathLongGoal) {
        shortGoals.map(goal => {
            axios.delete(`${pathShortGoal}/${goal._id}`);
        });
        axios.delete(`${name}/${id}`);
    } else {
        axios.delete(`${name}/${id}`);
    }

}

