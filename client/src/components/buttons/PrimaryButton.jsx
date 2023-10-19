import React from 'react'

export const PrimaryButton = ({ children, handleClick, name }) => {
    
    return (
        <button onClick={handleClick} className="btn-primary">{children}{name}</button>
    )
}
