import React from 'react'
import './LoginSignUp.css'
import emailIcon from '../Assets/email.png'
import passwordIcon from '../Assets/password.png'
import personIcon from '../Assets/person.png'

const LoginSignUp = ({ onLogin }) => {
    const [action, setAction] = React.useState("Login")
    const [form, setForm] = React.useState({
        user: '',
        email: '',
        password: '',
    })

    const handleChange = (event) => {
        const { name, value } = event.target
        setForm((currentForm) => ({
            ...currentForm,
            [name]: value,
        }))
    }

    const handleAccess = () => {
        onLogin({
            name: form.user || 'Usuario interno',
            email: form.email || 'usuario@hospital.gob.pe',
            role: 'Personal hospitalario',
        })
    }

    return (
        <div className="container">
            <div className="header">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                {action === "Login" ? <div></div> : <div className="input">
                    <img src={personIcon} alt="user icon" />
                    <input name="user" type="text" placeholder="Usuario" value={form.user} onChange={handleChange} />
                </div>}

                <div className="input">
                    <img src={emailIcon} alt="email icon" />
                    <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
                </div>
                <div className="input">
                    <img src={passwordIcon} alt="password icon" />
                    <input name="password" type="password" placeholder="Contraseña" value={form.password} onChange={handleChange} />
                </div>
            </div>
            {action === "SignUp" ? <div></div> : <div className="forgot-password">¿Olvidó su contraseña? <span>Haga Click Aquí</span></div>}
            <div className="submit-container">
                <button className={action === "Login" ? "submit gray" : "submit"} onClick={() => action === "SignUp" ? handleAccess() : setAction("SignUp")}>Sign Up</button>
                <button className={action === "SignUp" ? "submit gray" : "submit"} onClick={() => action === "Login" ? handleAccess() : setAction("Login")}>Log In</button>
            </div>
        </div>
    )
}

export default LoginSignUp
