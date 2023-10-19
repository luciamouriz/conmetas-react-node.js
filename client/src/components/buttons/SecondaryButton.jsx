import React from 'react'

export const SecondaryButton = ({ children, handleClick, name }) => {
    return (
        <button onClick={handleClick} className="btn-secondary"> {children} {name} </button>
    )
}
