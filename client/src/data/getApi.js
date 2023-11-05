
import axios from "../axios";

export const getApi = (id, url) => {
    
    const config = {
        withCredentials: true, // Habilita el intercambio de cookies
    };

    return axios.get(`${url}/${id}`, config);
}
