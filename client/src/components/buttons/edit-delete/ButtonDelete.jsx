import imgdelete from "../../../assets/delete.svg";
import { DeleteOneGoal } from "../../data/DeleteOneGoal";
import axios from 'axios';
import { useEffect, useState } from 'react';

export const ButtonDelete = ({ idGoal }) => {

    const [shortGoals, setShortGoals] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:5000/api/short-goals')
            .then(response => setShortGoals(response.data));
    }, []);

    const handleDeleteGoal = () => {
        const relatedShortGoals = shortGoals.filter(meta => idGoal.id === meta.ref_long_goals);
        DeleteOneGoal(idGoal.id, idGoal.class, relatedShortGoals)
    }


    return (
        <button onClick={handleDeleteGoal} className='button-delete'>
            <img src={imgdelete} />
            <span>Borrar</span>
        </button>
    )
}
