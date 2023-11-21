import React from 'react'
import './buttons.scss';
export const TertiaryButton = ({ children, handleClick, name }) => {
    
    return (
        <button onClick={handleClick} className="btn-tertiary">{children}{name}</button>
    )
}