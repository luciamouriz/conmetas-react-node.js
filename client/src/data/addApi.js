import axios from "../axios";

export const addApi = async (data, path) => {
    
    return await axios.post(path, data);
}
