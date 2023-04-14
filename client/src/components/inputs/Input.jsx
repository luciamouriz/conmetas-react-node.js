export const Input = ({ onChange, value, type }) => {


    const handleChange = event => {
        onChange(event.currentTarget.value)
    }

    return (
        <input className="input" value={value} type={type} onChange={handleChange} />

    )
}
