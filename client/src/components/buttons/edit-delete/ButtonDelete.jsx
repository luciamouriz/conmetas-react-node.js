import imgdelete from "../../../assets/delete.svg";
import { DeleteOneGoal } from "../../data/DeleteOneGoal";

export const ButtonDelete = ({ idGoal }) => {

    /**
     * Controlamos que la meta a corto plazo no supere la fecha de la meta a largo plazo.
     * Asi que si cambia el id de meta a largo plazo en el combobox lo va a coger el useEffect
     */
    const handleDeleteGoal = () => {

        DeleteOneGoal(idGoal.id, idGoal.class)/* .then(response => {
            socket.emit('messageDelete', idGoal.id, idGoal.class)
        }) */

    }


    return (
        <button onClick={handleDeleteGoal} className='button-delete'>
            <img src={imgdelete} />
            <span>Borrar</span>
        </button>
    )
}
