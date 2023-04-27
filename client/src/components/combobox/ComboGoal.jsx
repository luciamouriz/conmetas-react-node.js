import { useRef } from "react";
import arrow from "../../assets/arrow-combo.svg"
import { getLongGoals } from '../../data/getLongGoals'
import { getShortGoals } from "../../data/getShortGoals";


export const ComboGoal = ({ day, month, onChange, value, name, longGoal }) => {

    let data = longGoal ? getLongGoals() : getShortGoals();
    const comboRef = useRef(null)
    

    const handleChange = event => {
        onChange(comboRef.current.value)
    }

 
    return (
        <select ref={comboRef} onChange={handleChange} value={value} className='combobox' style={{
            WebkitAppearance: 'none',
            MozAppearance: 'none',
            appearance: 'none',
            backgroundImage: `url(${arrow})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '96%',
        }}>
            <option value="0">{name}</option>
            {data.map((data, index) =>
                day < data.date.toString().substring(8, 10) && month < data.date.toString().substring(6, 7) &&
                <option key={index} value={data._id}>{data.description}</option>
            )}

        </select>
    )
}
