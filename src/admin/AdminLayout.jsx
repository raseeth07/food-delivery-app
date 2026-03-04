
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { motion } from "framer-motion";

const AdminLayout = () => {
    return (
        <div className="flex min-h-screen bg-primary text-textColor font-sans">
            <Sidebar />
            <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <Outlet />
                </motion.div>
            </main>
        </div>
    );
};

export default AdminLayout;
