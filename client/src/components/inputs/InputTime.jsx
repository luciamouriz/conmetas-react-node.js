import { useRef } from "react"
import './inputs.scss';
export const InputTime = ({ id, onChange, hour, value }) => {


    const inputRef = useRef(null)

    const handleClick = event => {

        if (hour.hour1 === undefined && hour.hour2 != undefined) {
            inputRef.current.classList.add('input-error')
        } else {
            inputRef.current.classList.remove('input-error')
        }
    }
    
    return (
        <input id={id} ref={inputRef} className="input-time" value={value} type="time" onChange={onChange} onClick={handleClick}/>
    )
}