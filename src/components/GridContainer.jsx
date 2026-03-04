import { motion } from "framer-motion";
import { staggerContainer } from "../utils/animations";

function GridContainer({ children }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))]
  gap-[30px] md:grid-cols-[repeat(auto-fill,minmax(320px,1fr))]"
    >
      {children}
    </motion.div>
  );
}

export default GridContainer;
