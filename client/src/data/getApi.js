import Cookies from "js-cookie";
import axios from "../axios";

export const getApi = (id, url) => {
    const miCookie = Cookies.get('myToken');
    console.log(miCookie)
    const config = {
        headers: {
            Authorization: `${miCookie}`,
        },
    };
    return axios.get(`${url}/${id}`, config);
}
