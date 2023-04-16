import axios from "../axios";

export const addApi = async (data, path) => {
    const username = 'lucia';
    const password = 'conmetas';

    const config = {
        headers: {
            'Content-Type': 'application/json'
        },
        auth: {
            username: username,
            password: password
        }
    };

    return await axios.post(path, data, config);
}
