import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year, idGoal, activeOnMouseLeave }) => {

    return (

        <div className='buttons-edit-delete'>
            <ButtonEdit day={day} month={month} year={year} idGoal={idGoal} /* activeOnMouseLeave={activeOnMouseLeave} *//>
            <ButtonDelete idGoal={idGoal}/*  activeOnMouseLeave={activeOnMouseLeave} */ />
        </div>


    )
}
