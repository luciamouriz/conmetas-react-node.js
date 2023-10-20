import React from 'react'

export const ButtonSignOff = () => {
    
    const handleSignOff = () => {
        localStorage.clear();
        location.href = "/";
    }
    return (
        <button className='button-sign-off' onClick={handleSignOff}>Cerrar Sesion</button>
    )
}
