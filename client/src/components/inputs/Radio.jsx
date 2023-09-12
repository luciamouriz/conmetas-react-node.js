import React from "react"

export const Radio = ({ value, label, onChange, checked }) => {



    const handleRadioChange = event => {
        onChange && onChange(value)


    }


    return (
        <React.Fragment>
            <label htmlFor={value}>{label}</label>
            <input type="radio" id={value} value={value} name="radio" onChange={handleRadioChange} checked={checked} />

        </React.Fragment>
    )
}
