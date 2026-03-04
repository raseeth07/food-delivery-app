import { MdClose } from "react-icons/md";
import { formatCurrency } from "../../utils/helpers";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  getCart,
  getTotalCartPrise,
} from "../../redux/features/cartSlice";

import Button from "../Button";
import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import { useNavigate } from "react-router-dom";

function Cart({ showCart, setShowCart }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(getCart);
  const totalPrice = useSelector(getTotalCartPrise);

  return (
    <>
      <div
        className={`transition-right fixed z-50 duration-500 ease-in-out ${showCart ? "right-0" : "right-[-500px]"
          } top-[80px]
      h-[calc(100vh-80px)] w-full border-l border-accent/40 bg-primary/95 backdrop-blur-3xl md:w-[450px] text-accent shadow-[-20px_0_50px_rgba(212,175,55,0.15)]`}
      >
        <div className="flex h-[70px] items-center justify-between border-b border-accent/20 px-[30px] font-serif font-black uppercase tracking-luxury">
          <p className="text-gold">Your Cart</p>
          <MdClose
            className="cursor-pointer text-3xl hover:text-gold transition-all duration-500 hover:rotate-90"
            onClick={() => setShowCart(false)}
          />
        </div>

        <div className=" flex h-[calc(100%-40px)] flex-col justify-between ">
          <div className="mt-[10px] flex flex-col gap-[10px] overflow-y-auto">
            {cartItems?.length > 0 ? (
              cartItems?.map((item) => {
                return <CartItem item={item} key={item.image} />;
              })
            ) : (
              <EmptyCart />
            )}
          </div>

          <div className="text-center">
            <div className="mb-[20px] flex items-center justify-between bg-accent/5 border-y border-accent/20 p-[30px]">
              <h5 className="font-serif font-black uppercase tracking-luxury text-xs text-accent/60">Total:</h5>
              <p className="text-3xl font-serif font-black text-gold drop-shadow-gold">{formatCurrency(totalPrice || 0)} </p>
            </div>

            {cartItems?.length > 0 && (
              <div className="flex items-center gap-[10px] p-[10px]">
                <Button styles="w-full" onClick={() => navigate("/orders")}>
                  Order Now
                </Button>
                <Button
                  styles="w-full"
                  variation="secondary"
                  onClick={() => dispatch(clearCart())}
                >
                  Clear Cart
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed left-0 top-[60px] z-20 ${showCart ? "h-full" : "h-0"
          } w-full bg-[#00000080]`}
        onClick={() => setShowCart(false)}
      ></div>
    </>
  );
}

export default Cart;
