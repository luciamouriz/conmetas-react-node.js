
import axios from 'axios';

export const GetOneGoal = (id,name) => {

    return axios.get(`http://localhost:5000/api/${name}/${id}`);
}
