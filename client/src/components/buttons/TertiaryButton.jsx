import React from 'react'

export const TertiaryButton = ({ children, handleClick, name }) => {
    
    return (
        <button onClick={handleClick} className="btn-tertiary">{children}{name}</button>
    )
}