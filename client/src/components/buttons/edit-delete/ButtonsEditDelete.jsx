import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year, refbg, idGoal, activeOnMouseLeave}) => {

    return (

        <div className='buttons-edit-delete' /* onMouseLeave={activeOnMouseLeave} */ >
            <ButtonEdit day={day} month={month} year={year} refbg={refbg} idGoal={idGoal}/>
            <ButtonDelete idGoal={idGoal} activeOnMouseLeave={activeOnMouseLeave}/>
        </div>


    )
}
