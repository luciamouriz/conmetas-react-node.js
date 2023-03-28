import imgdelete from "../../../assets/delete.svg";


export const ButtonDelete = () => {
    return (
        <button className='button-delete'>
            <img src={imgdelete} />
            <span>Borrar</span>
        </button>
    )
}
