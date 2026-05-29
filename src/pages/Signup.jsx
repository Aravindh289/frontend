import { useState } from 'react';

import {
    useNavigate,
    Link
}
from 'react-router-dom';

import {
    FaEye,
    FaEyeSlash
}
from "react-icons/fa";

function Signup()
{
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    function checkSignup(e)
    {
        e.preventDefault();

        const user =
        document.getElementById("user").value;

        const email =
        document.getElementById("email").value;

        const pass =
        document.getElementById("pass").value;

        const userregex =
        /^[a-zA-Z0-9]+$/;

        const emailregex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const passregex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

        if(!userregex.test(user))
        {
            alert("Invalid username");
        }
        else if(emailregex.test(email) === false)
        {
            alert("Invalid email");
        }
        else if(!passregex.test(pass))
        {
            alert("Invalid password");
        }
        else
        {
            alert("Signup successful!");
            navigate('/');
        }
    }

    return (
        <>
            <h1>Signup Page</h1>

            <form onSubmit={checkSignup}>

                <input
                    id="user"
                    type="text"
                    placeholder = 'username'
                    required
                />

                <br/><br/>

                <input
                    id="email"
                    type="email"
                    placeholder='email'
                    required
                />

                <br/><br/>

                <div>

                    <input
                        id="pass"
                        type={
                            showPassword
                            ?
                            "text"
                            :
                            "password"
                        }
                        placeholder='password'
                        required
                    />

                    {
                        showPassword ?

                        <FaEyeSlash
                            onClick={() =>
                            setShowPassword(false)}
                            style={{
                                cursor:"pointer",
                                marginLeft:"10px"
                            }}
                        />

                        :

                        <FaEye
                            onClick={() =>
                            setShowPassword(true)}
                            style={{
                                cursor:"pointer",
                                marginLeft:"10px"
                            }}
                        />
                    }

                </div>

                <br/><br/>

                <button type='submit'>
                    Signup
                </button>

            </form>

            <br/>

            <p>
                Already have account ?

                <Link to="/login">
                    Login
                </Link>
            </p>
        </>
    );
}

export default Signup;