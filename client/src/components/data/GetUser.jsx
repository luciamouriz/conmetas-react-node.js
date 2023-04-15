import axios from "../../axios";

export const GetUser = (id) => {

    return axios.get(`users/${id}`);
}
