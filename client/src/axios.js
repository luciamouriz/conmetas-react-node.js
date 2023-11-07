import axios from 'axios';
import { URL } from './generic';


const instance = axios.create({
    baseURL: `${URL}/api/`,
    withCredentials: true, //Para mandar al servidor las cookies
})

export default instance;