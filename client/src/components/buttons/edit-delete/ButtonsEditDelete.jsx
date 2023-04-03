import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year, refbg, idGoal, onMouseOut }) => {

    console.log(idGoal)
    return (
        <div className='buttons-edit-delete' onMouseLeave={onMouseOut}>
            <ButtonEdit day={day} month={month} year={year} refbg={refbg} idGoal={idGoal} />
            <ButtonDelete idGoal={idGoal}/>
        </div>
    )
}
