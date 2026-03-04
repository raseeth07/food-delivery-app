
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../redux/features/authSlice";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { toast } from "react-hot-toast";
import {
    MdDashboard,
    MdRestaurantMenu,
    MdShoppingCart,
    MdPeople,
    MdSettings,
    MdLogout,
    MdKeyboardArrowLeft
} from "react-icons/md";

const Sidebar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = async () => {
        try {
            if (auth) await signOut(auth);
            dispatch(logoutUser());
            toast.success("Disconnected from estate servers.");
            navigate("/admin/login");
        } catch (error) {
            toast.error("Logout failed.");
        }
    };

    const menuItems = [
        { title: "Dashboard", icon: <MdDashboard />, path: "/admin" },
        { title: "Menu Items", icon: <MdRestaurantMenu />, path: "/admin/products" },
        { title: "Orders", icon: <MdShoppingCart />, path: "/admin/orders" },
        { title: "Customers", icon: <MdPeople />, path: "/admin/customers" },
        { title: "Settings", icon: <MdSettings />, path: "/admin/settings" },
    ];

    return (
        <div className="w-72 min-h-screen bg-black border-r border-accent/20 flex flex-col p-6 sticky top-0">
            <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center text-primary text-2xl font-black">
                    A
                </div>
                <h1 className="text-xl font-serif font-black uppercase tracking-luxury text-gold">
                    Admin <span className="text-accent">Panel</span>
                </h1>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive
                                ? "bg-accent text-primary shadow-gold"
                                : "text-secondaryText hover:bg-accent/10 hover:text-gold"
                                }`}
                        >
                            <span className={`text-2xl ${isActive ? "" : "group-hover:scale-110 transition-transform"}`}>
                                {item.icon}
                            </span>
                            <span className="font-bold text-sm uppercase tracking-widest">
                                {item.title}
                            </span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-6 border-t border-accent/10">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all font-bold text-sm uppercase tracking-widest"
                >
                    <MdLogout className="text-2xl" />
                    Logout
                </button>

                <Link to="/" className="mt-4 flex items-center gap-2 text-[10px] text-secondaryText hover:text-accent uppercase tracking-[0.2em] transition-all">
                    <MdKeyboardArrowLeft /> Back to Website
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
