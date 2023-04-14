import axios from "../../axios";

export const AddUser = async (data) => {
    const path = 'users';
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
