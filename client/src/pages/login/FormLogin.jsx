import { Link } from "react-router-dom"
import imgLogin from "../../assets/logo-login.svg"
import { Footer } from "../../components/footer/Footer"

export const FormLogin = ({ children, title }) => {
    {/* <div className='login-grid'>
             <img src={imgLogin} className='img-login' /> 
            <form className='login-wrapper'>
                <h2 className='title-login'>{title}</h2>
                {children}
                <Footer/>
            </form >

             <div className='cube'></div> 
        </div> */}

    return (
        <div className="form-login">
            <div className="logo-login"><img src={imgLogin}/></div>
            <div className='header-login'></div>
            <form >
               {/*  <h2 className='title-login'>{title}</h2> */}
                {children}

            </form >
        </div>

    )
}
