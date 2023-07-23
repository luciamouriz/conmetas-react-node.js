import axios from "../axios";

export const getApi = (id, url) => {

    return axios.get(`${url}/${id}`);
}
