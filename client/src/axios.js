import axios from 'axios';
import { URL } from './generic';

const instance = axios.create({
    baseURL: `${URL}/api/`,
})


export default instance;