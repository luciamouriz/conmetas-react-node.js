import axios from 'axios';
import { URL } from './generic';


const instance = axios.create({
    baseURL: `${URL}/api/`,
    
    withCredentials: true,
})

export default instance;