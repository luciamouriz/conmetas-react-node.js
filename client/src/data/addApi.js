import axios from "../axios";

export const addApi = async (data, path) => {
    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
    };

    return await axios.post(path, data, config);
}
