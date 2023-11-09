import React from 'react'

export const TextArea = ({ onChange, value, length }) => {
    return (
        <textarea maxLength={length} onChange={onChange} value={value}></textarea>
    )
}
