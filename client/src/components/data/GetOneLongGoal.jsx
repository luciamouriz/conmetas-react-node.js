
import axios from 'axios';

export const GetOneLongGoal = (id) => {

    return axios.get(`http://localhost:5000/api/long-goals/${id}`);
}
