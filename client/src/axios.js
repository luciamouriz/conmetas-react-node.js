import axios from 'axios';
import { URL } from './generic';


const instance = axios.create({
/*     baseURL: "http://www.conmetas.es/api/", */
    baseURL: `${URL}/api/`,
})

export default instance;