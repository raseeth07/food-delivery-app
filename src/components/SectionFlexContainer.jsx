import { Link } from "react-router-dom";
import Button from "./Button";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/animations";

function SectionFlexContainer({
  images,
  title,
  description,
  content,
  flex = "md:flex-row",
}) {
  const isReversed = flex.includes("reverse");

  return (
    <div
      className={`flex flex-col items-center justify-between gap-[20px] ${flex}`}
    >
      <motion.div
        className="w-full md:w-[50%]"
        variants={fadeIn(isReversed ? "left" : "right", "spring", 0.2, 1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <img src={images} alt={title} />
      </motion.div>
      <motion.div
        className="w-full text-center text-base font-bold md:w-[50%] md:text-left md:text-lg"
        variants={fadeIn(isReversed ? "right" : "left", "spring", 0.4, 1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="text-yellow">{description}</p>
        <h1 className="text-4xl md:text-2xl">{title}</h1>
        <p className="my-[10px] text-lightGray">
          {content ||
            "We make tasty food for you. Order now and enjoy with your family."}
        </p>
        <Link to={"/orders"}>
          <Button>Order Now</Button>
        </Link>
      </motion.div>
    </div>
  );
}

export default SectionFlexContainer;
