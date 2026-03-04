import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";
import { setUser } from "../redux/features/authSlice";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { pageVariants } from "../utils/animations";
import { MdEmail, MdLockOutline, MdArrowBack, MdPersonAdd, MdLogin } from "react-icons/md";
import Container from "./Container";
import Button from "./Button";
import toast from "react-hot-toast";

const initialState = {
  email: "",
  password: "",
};

function AuthForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [values, setValues] = useState(initialState);
  const { email, password } = values;

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const createAccount = async () => {
    setLoading(true);
    if (!auth) {
      // Demo Fallback
      setTimeout(() => {
        const mockUser = { uid: "demo-" + Date.now(), email: email };
        dispatch(setUser(mockUser));
        toast.success("Welcome to the Estate Collection!");
        setLoading(false);
        navigate("/");
      }, 1500);
      return;
    }

    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      const serializedUser = { uid: user.uid, email: user.email };
      dispatch(setUser(serializedUser));
      toast.success("Profile created successfully.");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const logIn = async () => {
    setLoading(true);
    if (!auth) {
      // Demo Fallback
      setTimeout(() => {
        const mockUser = { uid: "demo-user", email: email };
        dispatch(setUser(mockUser));
        toast.success("Welcome back, Patron.");
        setLoading(false);
        navigate("/");
      }, 1500);
      return;
    }

    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      const serializedUser = { uid: user.uid, email: user.email };
      dispatch(setUser(serializedUser));
      toast.success("Authentication successful.");
      navigate("/");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthClick = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error("Credentials required.");
      return;
    }
    if (isLogin) {
      logIn();
    } else {
      createAccount();
    }
  };

  return (
    <Container>
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex min-h-[calc(100vh-100px)] items-center justify-center p-4"
      >
        <div className="w-full max-w-lg">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-[10px] text-accent/40 hover:text-gold uppercase tracking-[0.3em] font-black transition-all mb-8 group"
          >
            <MdArrowBack className="group-hover:-translate-x-1 transition-transform" />
            Back to Reality
          </button>

          <form className="luxury-card p-10 md:p-14 flex flex-col gap-8 bg-primary/20 backdrop-blur-xl border-accent/30 shadow-2xl relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-16 -mt-16 pointer-events-none" />

            <div className="text-center">
              <h3 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold mb-2">
                {isLogin ? "Patron Login" : "Estate Registry"}
              </h3>
              <p className="text-secondaryText text-xs italic tracking-widest">
                {isLogin ? "Welcome back to your royal collection." : "Begin your journey into fine dining."}
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-accent/60 ml-4">Imperial Email</label>
                <div className="relative">
                  <MdEmail className="absolute left-5 top-1/2 -translate-y-1/2 text-accent/40 text-xl" />
                  <input
                    name="email"
                    type="email"
                    required
                    className="input pl-14"
                    placeholder="patron@estate.com"
                    value={email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase font-black tracking-widest text-accent/60 ml-4">Protection Key</label>
                <div className="relative">
                  <MdLockOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-accent/40 text-xl" />
                  <input
                    name="password"
                    type="password"
                    required
                    className="input pl-14"
                    placeholder="••••••••"
                    value={password}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <Button
              styles="w-full py-5 flex items-center justify-center gap-3 !rounded-full text-xs font-black"
              onClick={handleAuthClick}
              disabled={loading}
            >
              {loading ? (
                <span className="animate-pulse tracking-widest">COMMITTING...</span>
              ) : (
                <>
                  {isLogin ? <MdLogin className="text-lg" /> : <MdPersonAdd className="text-lg" />}
                  {isLogin ? "AUTHENTICATE" : "REGISTER PROFILE"}
                </>
              )}
            </Button>

            <div className="flex flex-col items-center gap-4 mt-2">
              <p className="text-[10px] text-secondaryText uppercase tracking-[0.3em]">
                {isLogin ? "First time at the estate?" : "Already a registered patron?"}
              </p>
              <button
                type="button"
                className="text-xs font-black text-gold uppercase tracking-[0.2em] hover:text-accent transition-all border-b border-gold/20 hover:border-accent pb-1"
                onClick={() => setIsLogin((p) => !p)}
              >
                {isLogin ? "Request Membership" : "Identify Yourself"}
              </button>
            </div>

            {!auth && (
              <div className="mt-4 p-4 rounded-2xl bg-accent/5 border border-accent/10 text-center">
                <p className="text-[8px] text-secondaryText uppercase tracking-widest leading-relaxed">
                  Notice: We are currently in <span className="text-gold font-bold">Exclusive Demo Mode</span>.<br />
                  Any credentials will be accepted for preview purposes.
                </p>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </Container>
  );
}

export default AuthForm;
