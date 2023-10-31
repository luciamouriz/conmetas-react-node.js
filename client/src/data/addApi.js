import axios from "../axios";

export const addApi = async (data, path) => {
    const config = {
        headers: {
            Authorization: localStorage.getItem('token'),
        },
        withCredentials: true, // Habilita el intercambio de cookies
    };

    return await axios.post(path, data, config);
}
