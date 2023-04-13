import React from 'react'

export const PrimaryButton = ({ handleClick, name }) => {
    
    return (
        <button onClick={handleClick} className="primary-button">{name}</button>
    )
}
