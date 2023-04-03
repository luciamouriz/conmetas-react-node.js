import axios from 'axios';

export const DeleteOneGoal = (id, name, shortGoals) => {

    if (name === "long-goals") {
        shortGoals.map(goal => {
            axios.delete(`http://localhost:5000/api/short-goals/${goal._id}`);
        });
        axios.delete(`http://localhost:5000/api/${name}/${id}`);
    } else {
        axios.delete(`http://localhost:5000/api/${name}/${id}`);
    }

}

