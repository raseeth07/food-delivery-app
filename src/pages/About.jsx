import {
  Container,
  HeroSection,
  ChickenSection,
  OurBurger,
  PizzaSection,
  OurTeam,
  DeliverySection,
} from "../components";

import { motion } from "framer-motion";
import { pageVariants } from "../utils/animations";

function About() {
  return (
    <motion.div
      className="mt-[20px]"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Container>
        <div className="flex flex-col gap-[60px]">
          <HeroSection />
          <ChickenSection />
          <OurBurger flex={"md:flex-row-reverse"} />
          <PizzaSection />
          <OurTeam />
        </div>
      </Container>
      <DeliverySection />
    </motion.div>
  );
}

export default About;
