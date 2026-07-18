import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PublicMap from "./pages/PublicMap";

export default function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Temporary: Dashboard is the home page */}

                <Route

                    path="/"

                    element={<Navigate to="/dashboard" replace />}

                />

                <Route

                    path="/login"

                    element={<Login />}

                />

                <Route

                    path="/dashboard"

                    element={<Dashboard />}

                />

                {/* Public map remains available */}

                <Route

                    path="/public"

                    element={<PublicMap />}

                />

            </Routes>

        </BrowserRouter>

    );

}