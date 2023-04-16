import axios from "../axios";

export const deleteOneGoal = (id, name, shortGoals) => {

    if (name === "long-goals") {
        shortGoals.map(goal => {
            axios.delete(`short-goals/${goal._id}`);
        });
        axios.delete(`${name}/${id}`);
    } else {
        axios.delete(`${name}/${id}`);
    }

}

