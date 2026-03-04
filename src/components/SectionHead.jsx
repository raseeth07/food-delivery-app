import { MdOutlineEast } from "react-icons/md";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/animations";

function SectionHead({ title, showLink = true, to }) {
  return (
    <div className="relative mb-12 flex items-center justify-between py-4 overflow-hidden border-b border-accent/20">
      <motion.h2
        className="text-3xl md:text-4xl font-serif font-black uppercase tracking-luxury luxury-text-shine"
        variants={fadeIn("right", "spring", 0.1, 1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>
      {showLink && (
        <motion.div
          variants={fadeIn("left", "spring", 0.1, 1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            to={to}
            className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-accent hover:text-gold transition-all duration-500 group"
          >
            See More
            <MdOutlineEast className="text-xl group-hover:translate-x-3 transition-transform duration-500" />
          </Link>
        </motion.div>
      )}
      {/* Cinematic Underline */}
      <motion.div
        className="absolute bottom-[-1px] left-0 h-[2px] bg-gradient-to-r from-accent to-transparent"
        initial={{ width: 0 }}
        whileInView={{ width: "20%" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      ></motion.div>
    </div>
  );
}

export default SectionHead;
