import { Container, OrdersList } from "../components";
import { motion } from "framer-motion";
import { pageVariants } from "../utils/animations";

function Orders() {
  return (
    <motion.div
      className="mt-[20px]"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Container>
        <OrdersList />
      </Container>
    </motion.div>
  );
}

export default Orders;
