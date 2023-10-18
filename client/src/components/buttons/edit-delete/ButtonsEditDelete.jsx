import { ButtonDeleteGoal } from './ButtonDeleteGoal'
import { ButtonEditGoal } from './ButtonEditGoal'

export const ButtonsEditDelete = ({ day, month, year, idGoal, activeOnMouseLeave }) => {

    return (

        <div className='buttons-edit-delete'>
            <ButtonEditGoal day={day} month={month} year={year} idGoal={idGoal} /* activeOnMouseLeave={activeOnMouseLeave} *//>
            <ButtonDeleteGoal idGoal={idGoal}/*  activeOnMouseLeave={activeOnMouseLeave} */ />
        </div>


    )
}
