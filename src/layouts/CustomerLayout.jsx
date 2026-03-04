
import { Header, Footer, ScrollToTop } from "../components";
import { Outlet } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

const CustomerLayout = () => {
    return (
        <div className="flex flex-col bg-primary text-textColor min-h-screen">
            <ScrollToTop />
            <Header />
            <main className="mt-[80px]">
                <AnimatePresence mode="wait">
                    <Outlet />
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
};

export default CustomerLayout;
