import "../styles/dashboard.css";

import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

export default function DashboardLayout({ children }) {

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Navbar />

                {children}

            </div>

        </div>

    );

}