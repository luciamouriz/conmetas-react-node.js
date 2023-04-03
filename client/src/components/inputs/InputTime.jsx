import { useRef } from "react"

export const InputTime = ({ onChange, hour, value }) => {


    const inputRef = useRef(null)


    const handleChange = event => {
        onChange(inputRef.current.value)
    }

    const handleClick = event => {

        if (hour.hour1 === undefined && hour.hour2 != undefined) {
            inputRef.current.classList.add('input-error')
        } else {
            inputRef.current.classList.remove('input-error')
        }
    }
    
    return (

        <input ref={inputRef} className="input-time" value={value} type="time" onChange={handleChange} onClick={handleClick}/>

    )
}