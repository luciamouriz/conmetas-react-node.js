import axios from "../axios";

export const updateApi = async (data, path, id) => {

    const path0 = `${path}/${id}`;

    const config = {
        headers: {
            Authorization: localStorage.getItem('token'),
        },
        withCredentials: true, // Habilita el intercambio de cookies
    };

    return await axios.patch(path0, data, config);

} 
