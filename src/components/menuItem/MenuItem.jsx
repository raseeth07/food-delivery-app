import { MdStarRate, MdShoppingBasket } from "react-icons/md";
import { formatCurrency } from "../../utils/helpers";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  addItem,
  getCurrentQuantityById,
} from "../../redux/features/cartSlice";

import Button from "../Button";
import styles from "./MenuItem.module.css";
import toast from "react-hot-toast";

import { fadeIn } from "../../utils/animations";

function MenuItem({ item }) {
  const dispatch = useDispatch();
  const { image, title, id, price } = item || {};
  const starCount = 5;

  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const isInCart = currentQuantity > 0;

  return (
    <motion.div
      variants={fadeIn("up", "spring", 0, 0.5)}
      className={`${styles["menu-item"]} group flex flex-col justify-between cursor-pointer luxury-card !p-4 transition-all duration-700`}
      whileHover={{ y: -10 }}
    >
      {/* Visual Priority: Bold Food Image */}
      <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl bg-primary/40 border-2 border-accent/20 group-hover:border-accent shadow-gold group-hover:shadow-gold-lg transition-all duration-700">
        <motion.img
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.8 }}
          src={image}
          alt={title}
          className="relative z-10 w-[85%] h-[85%] object-contain drop-shadow-[0_15px_15px_rgba(0,0,0,0.5)]"
        />
        {/* Cinematic Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute h-32 w-32 rounded-full bg-accent/5 blur-[50px] group-hover:bg-accent/10 transition-all duration-700"></div>
      </div>

      <div className="flex flex-col gap-3 px-2 pt-5 pb-2">
        {/* Text Metadata below image */}
        <div className="flex items-center gap-[3px]">
          {Array.from({ length: starCount }, (_, index) => (
            <MdStarRate key={index} className="text-sm text-gold" />
          ))}
        </div>

        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="text-lg md:text-xl font-serif font-black uppercase tracking-luxury text-gold leading-tight drop-shadow-sm">
              {title}
            </h3>
            <span className="text-xl md:text-2xl font-sans font-black text-accent drop-shadow-gold">
              {formatCurrency(price)}
            </span>
          </div>

          {!isInCart && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                dispatch(addItem(item));
                toast.success(`'${title}' added to cart successfully.`);
              }}
              styles="!px-5 !py-5 shadow-gold hover:shadow-gold-lg"
            >
              <MdShoppingBasket className="text-2xl" />
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default MenuItem;
