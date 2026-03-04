import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { MdLogout } from "react-icons/md";

import noUserImage from "../../assets/user.png";
import avatarImage from "../../assets/avatar.png";

function Avatar({ setShowConfirmDelete }) {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [showLoginBtn, setShowLoginBtn] = useState(false);

  const handleClickAvatar = () => {
    if (user) {
      setShowLoginBtn((prev) => !prev);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="relative group" onClick={handleClickAvatar}>
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="w-10 h-10 rounded-full border-2 border-accent/40 flex items-center justify-center bg-accent/5 backdrop-blur-sm shadow-gold group-hover:border-accent transition-all duration-500 overflow-hidden"
      >
        <img
          src={user ? avatarImage : noUserImage}
          alt="User Avatar"
          className={`w-full h-full object-cover ${!user && 'p-1 opacity-50'}`}
        />
      </motion.div>

      {showLoginBtn && (
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          className="absolute right-0 top-[55px] flex w-[160px] flex-col items-stretch overflow-hidden luxury-card !rounded-2xl border-accent/30 bg-primary/95 shadow-gold-lg p-1 z-[100]"
          onClick={(e) => {
            e.stopPropagation();
            setShowConfirmDelete(true);
            setShowLoginBtn(false);
          }}
        >
          <button className="flex items-center justify-between px-5 py-3 text-xs font-black uppercase tracking-widest text-accent hover:bg-accent hover:text-primary transition-all duration-500 rounded-xl">
            <span>Sign Out</span>
            <MdLogout className="text-lg" />
          </button>
        </motion.div>
      )}
    </div>
  );
}

export default Avatar;
