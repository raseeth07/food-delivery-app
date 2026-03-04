
import { useState } from "react";
import { useDispatch } from "react-redux";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { setUser } from "../../redux/features/authSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { MdLockOutline, MdEmail, MdShield } from "react-icons/md";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // In a real app, you'd check a "role" field in Firestore
            // For this implementation, we authenticate and then redirect to dashboard
            if (auth) {
                const { user } = await signInWithEmailAndPassword(auth, email, password);
                const { uid, email: userEmail } = user;
                const serializedUser = { uid, email: userEmail, role: 'admin' };
                dispatch(setUser(serializedUser));
                toast.success("Welcome back, Commander.");
                navigate("/admin");
            } else {
                // Demo Mode
                if (email === "admin@feast.com") {
                    const mockUser = { uid: "admin-123", email: email, role: 'admin' };
                    dispatch(setUser(mockUser));
                    toast.success("Demo Access Granted.");
                    navigate("/admin");
                } else {
                    toast.error("Invalid Estate Credentials.");
                }
            }
        } catch (error) {
            toast.error(error.message || "Authentication failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-primary flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-accent/10 border border-accent/20 rounded-3xl flex items-center justify-center text-4xl text-accent mb-6 shadow-gold animate-pulse">
                        <MdShield />
                    </div>
                    <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold mb-2">Staff Portal</h2>
                    <p className="text-secondaryText italic text-sm tracking-widest">Identify yourself to enter the royal estate.</p>
                </div>

                <form onSubmit={handleLogin} className="luxury-card p-10 flex flex-col gap-8 bg-primary/20 backdrop-blur-xl border-accent/40 shadow-2xl">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-accent/60 ml-4">Imperial Email</label>
                            <div className="relative">
                                <MdEmail className="absolute left-5 top-1/2 -translate-y-1/2 text-accent/40 text-xl" />
                                <input
                                    type="email"
                                    required
                                    className="input pl-14"
                                    placeholder="admin@feast.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-[10px] uppercase font-black tracking-widest text-accent/60 ml-4">Access Key</label>
                            <div className="relative">
                                <MdLockOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-accent/40 text-xl" />
                                <input
                                    type="password"
                                    required
                                    className="input pl-14"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-5 bg-accent text-primary font-black uppercase tracking-[0.3em] rounded-full hover:bg-gold transition-all duration-500 shadow-gold hover:shadow-gold-lg disabled:opacity-50 disabled:cursor-not-allowed text-xs"
                    >
                        {loading ? "Authenticating..." : "Establish Connection"}
                    </button>

                    <div className="text-center mt-2">
                        <p className="text-[10px] text-secondaryText uppercase tracking-widest italic opacity-60">
                            Strictly for authorized personnel only.
                        </p>
                    </div>
                </form>

                <div className="mt-8 text-center">
                    <button
                        onClick={() => navigate("/")}
                        className="text-[10px] text-accent/40 hover:text-gold uppercase tracking-[0.3em] font-black transition-all"
                    >
                        ← Return to Public Site
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
