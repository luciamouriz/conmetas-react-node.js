
import axios from "../../axios";

export const GetOneGoal = (id,name) => {

    return axios.get(`${name}/${id}`);
}
