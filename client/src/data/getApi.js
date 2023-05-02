import axios from "../axios";

export const getApi = (id, name) => {

    return axios.get(`${name}/${id}`, { responseType: 'blob', });
}
