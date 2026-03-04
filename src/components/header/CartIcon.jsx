import { MdShoppingBasket } from "react-icons/md";
import { useSelector } from "react-redux";

function CartIcon({ toggleShowCart }) {
  const cartItemsNum = useSelector((state) => state.cart.cart.length);

  return (
    <div className="relative cursor-pointer" onClick={() => toggleShowCart()}>
      <MdShoppingBasket className="text-2xl" />
      <span
        className="absolute right-[-10px] top-[-8px] flex h-[20px] w-[20px]
              items-center justify-center rounded-full bg-accent text-[10px] font-black text-primary border border-primary shadow-gold"
      >
        {cartItemsNum}
      </span>
    </div>
  );
}

export default CartIcon;
