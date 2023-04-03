import axios from 'axios';

export const DeleteOneGoal = (id,name) => {

    return axios.delete(`http://localhost:5000/api/${name}/${id}`);
}

