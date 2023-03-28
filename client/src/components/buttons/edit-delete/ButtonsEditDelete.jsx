import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year, idGoal, onMouseOut}) => {


   

    return (
        <div className='buttons-edit-delete' onMouseLeave={onMouseOut}>
            <ButtonEdit day={day} month={month} year={year} idGoal={idGoal}/>
            <ButtonDelete />
        </div>
    )
}
