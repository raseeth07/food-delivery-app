import { formatCurrency } from "../../utils/helpers";
import UpdateItemQuantity from "./UpdateItemQuantity";

function CartItem({ item }) {
  const { image, title, qty, id, price } = item;

  return (
    <div
      className="flex items-center justify-between gap-4 border-b border-accent/10 px-6 py-4 hover:bg-accent/5 transition-colors duration-500"
    >
      <img src={image} alt="" className="w-16 luxury-image p-1" />
      <div className="mr-auto">
        <h5 className="text-sm font-serif font-black uppercase tracking-widest text-gold mb-1">{title}</h5>
        <span className="text-xs text-accent font-bold tracking-luxury">
          {formatCurrency(price)} {qty > 1 && <span className="text-secondaryText/60 ml-2">× {qty}</span>}
        </span>
      </div>

      <UpdateItemQuantity id={id} currentQuantity={qty} />
    </div>
  );
}

export default CartItem;
