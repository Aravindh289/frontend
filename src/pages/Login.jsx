import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login()
{
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    function checkLogin(e)
    {
        e.preventDefault();

        const user = document.getElementById("user").value;

        const pass = document.getElementById("pass").value;

        const userregex = /^[a-zA-Z0-9]+$/;

        const passregex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if(!userregex.test(user))
        {
            alert("Invalid username");
        }

        else if(!passregex.test(pass))
        {
            alert("Invalid password");
        }

        else
        {
            alert("Login successful!");

            navigate('/home');
        }
    }

    return (
        <>
            <h1>login page</h1>

            <form onSubmit={checkLogin}>

                <input
                    id="user"
                    type="text"
                    placeholder='username'
                    required
                />

                <br/>

                <div>

                <input
                    id="pass"
                    type={showPassword ? "text" : "password"}
                    placeholder='password'
                    required
                />

                {
                    showPassword ?

                    <FaEyeSlash
                        onClick={() => setShowPassword(false)}
                        style={{cursor:"pointer", marginLeft:"10px"}}
                    />

                    :

                    <FaEye
                        onClick={() => setShowPassword(true)}
                        style={{cursor:"pointer", marginLeft:"10px"}}
                    />
                }

                </div>

                <br/>

                <button type='submit'>
                    Login
                </button>
            
            </form>
        </>
    );
}

export default Login;