import { ButtonDelete } from './ButtonDelete'
import { ButtonEdit } from './ButtonEdit'

export const ButtonsEditDelete = ({ day, month, year }) => {
    return (
        <div className='buttons-edit-delete'>
            <ButtonEdit day={day} month={month} year={year} />
            <ButtonDelete />
        </div>
    )
}
