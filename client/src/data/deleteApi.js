
import axios from "../axios";
export const deleteApi = (url, id) => {
    axios.delete(`${url}/${id}`);
}
