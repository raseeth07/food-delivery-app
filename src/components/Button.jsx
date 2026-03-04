import { motion } from "framer-motion";

function Button({ children, variation = "regular", onClick, styles }) {
  const isPrimary = variation === "regular";

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08, boxShadow: "0 0 20px rgba(212, 175, 55, 0.6)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        rounded-full px-10 py-4 text-xs font-black tracking-[0.2em] uppercase transition-all duration-500
        ${isPrimary
          ? "bg-accent text-primary border-2 border-accent hover:bg-gold hover:border-gold"
          : "bg-transparent text-accent border-2 border-accent/40 hover:border-accent hover:bg-accent/5"}
        ${styles}
      `}
    >
      {children}
    </motion.button>
  );
}

export default Button;
