
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import { getUser } from "../redux/features/authSlice";

const ProtectAdmin = () => {
    const user = useSelector(getUser);

    // In a real application, you would check if user.email corresponds to an admin 
    // or if the user object has a 'role: admin' property from your database.
    // For this demonstration, we'll check for a logged-in user.

    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
};

export default ProtectAdmin;
