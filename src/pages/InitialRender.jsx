import { useNavigate } from 'react-router-dom';

function InitialRender()
{
    const navigate = useNavigate();
    return (
        <>
            <button onClick = { () => { navigate("/login") } }> Login </button>
            <button onClick = { () => { navigate("/signup") } }> Signup </button>             
        </>
    )
}   

export default InitialRender;