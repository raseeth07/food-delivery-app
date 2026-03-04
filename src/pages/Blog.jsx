import { Container, BlogsList } from "../components";
import { motion } from "framer-motion";
import { pageVariants } from "../utils/animations";

function Blog() {
  return (
    <motion.div
      className="mt-[20px]"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Container>
        <BlogsList />
      </Container>
    </motion.div>
  );
}

export default Blog;
