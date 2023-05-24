import axios from "../axios";

export const updateApi = async (data, path, id) => {

    const path0 = `${path}/${id}`;

    const config = {
        headers: {
            'Content-Type': 'application/json'
        }
    };
    
    return await axios.patch(path0, data, config);

} 
