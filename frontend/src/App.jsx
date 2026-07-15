import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PublicMap from "./pages/PublicMap";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route

                    path="/"

                    element={<PublicMap />}

                />

                <Route

                    path="/login"

                    element={<Login />}

                />

                <Route

                    path="/dashboard"

                    element={<Dashboard />}

                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;