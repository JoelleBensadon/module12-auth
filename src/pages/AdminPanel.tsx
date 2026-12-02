import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminPanel() {
    const { role } = useAuth();

    if (role !== "admin") {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div>
            <h1>Admin Panel</h1>
            <p>Manage Users</p>
            <p>View Reports</p>
        </div>
    );
}

export default AdminPanel;