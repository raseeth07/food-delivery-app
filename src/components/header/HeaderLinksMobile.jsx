import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { headerLinks } from "../../data/staticData";

function HeaderLinksMobile({ showLinks, setShowLinks }) {
  return (
    <>
      <motion.ul
        initial={{ opacity: 0, x: 200 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 200 }}
        className={`fixed z-50 flex flex-col items-center gap-8 duration-500 luxury-card !rounded-none !border-l border-accent/20 ${showLinks ? "right-0" : "right-[-100%]"
          } top-[80px] h-[calc(100vh-80px)] w-[80%] bg-primary/95 backdrop-blur-2xl p-12`}
      >
        {headerLinks.map((l) => {
          return (
            <li key={l.id} className="text-sm font-black uppercase tracking-[0.4em] transition-all duration-500 hover:text-gold">
              <NavLink
                to={l.to}
                onClick={() => setShowLinks(false)}
                className={({ isActive }) =>
                  isActive ? "text-gold border-b-2 border-gold pb-2" : "text-accent/80"
                }
              >
                {l.title}
              </NavLink>
            </li>
          );
        })}
      </motion.ul>

      {/* Overlay */}
      <div
        onClick={() => setShowLinks(false)}
        className={`fixed left-0 top-[80px] z-40 ${showLinks ? "h-screen w-screen opacity-100" : "h-0 w-0 opacity-0"
          } bg-black/60 backdrop-blur-sm transition-opacity duration-500`}
      ></div>
    </>
  );
}

export default HeaderLinksMobile;
