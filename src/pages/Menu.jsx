import { Container, MenuList } from "../components";
import { motion } from "framer-motion";
import { pageVariants } from "../utils/animations";

function Menu() {
  return (
    <motion.div
      className="mt-[20px]"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Container>
        <MenuList />
      </Container>
    </motion.div>
  );
}

export default Menu;
