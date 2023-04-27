import imgLogin from "../../assets/register.svg"

export const UILogin = ({children, title}) => {


    return (
        <div className='ui-grid-login'>
            <img src={imgLogin} className='img-login' />
            <form className='ui-login-wrapper'>
                <h3 className='ui-title-login'>{title}</h3>
                {children}
            </form >
            <div className='cube'></div>
        </div>
    )
}
