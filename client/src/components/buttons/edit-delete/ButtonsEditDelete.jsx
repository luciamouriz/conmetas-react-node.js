import { ModalDelete } from '../../modals/modal-delete/ModalDelete'
import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year, refbg, idGoal, mouseLeave }) => {


    return (
      
            <div className='buttons-edit-delete' onMouseLeave={mouseLeave}>
                <ButtonEdit day={day} month={month} year={year} refbg={refbg} idGoal={idGoal} />
                <ButtonDelete idGoal={idGoal} />
            </div>
    

    )
}
