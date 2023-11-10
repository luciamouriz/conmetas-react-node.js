import React from 'react'

export const TextArea = ({ onChange, value, maxlength }) => {

    return (
        <textarea maxlength={maxlength} onChange={onChange} value={value}></textarea>
    )
}
