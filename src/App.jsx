import Login from './pages/Login.jsx';

import Signup from './pages/Signup.jsx';

import Home from './pages/Home.jsx';

import InitialRender from './pages/InitialRender.jsx';

import {
    BrowserRouter,
    Routes,
    Route
}
from 'react-router-dom';

function App()
{
    return (
        <>        
        <BrowserRouter>

            <Routes>
                <Route
                    path="/"
                    element={<InitialRender />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                <Route
                    path="/home"
                    element={<Home />}
                />

            </Routes>

        </BrowserRouter>
        </>
    );
}

export default App;