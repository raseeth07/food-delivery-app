import { motion } from "framer-motion";
import { headerLinks } from "../../data/staticData";
import { NavLink } from "react-router-dom";

function HeaderLinksDesktop() {
  return (
    <motion.ul
      initial={{ opacity: 0, x: 200, y: 200 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, x: 200, y: 200 }}
      className={"flex items-center justify-between gap-[50px]"}
    >
      {headerLinks.map((l) => {
        return (
          <li key={l.id} className="text-xs font-black uppercase tracking-[0.3em] transition-all duration-500 hover:text-gold hover:drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]">
            <NavLink
              to={l.to}
              className={({ isActive }) =>
                isActive ? "text-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.4)] border-b border-gold/40 pb-1" : "text-accent/80"
              }
            >
              {l.title}
            </NavLink>
          </li>
        );
      })}
    </motion.ul>
  );
}

export default HeaderLinksDesktop;
