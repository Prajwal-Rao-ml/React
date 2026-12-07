import { useDispatch, useSelector } from "react-redux";
import { ShoppingBag } from "lucide-react";
import { addItem, clearCart, removeItem } from "../../features/cart/cartSlice.js";

export function ReduxCartDock() {
  const cartCount = useSelector((state) => state.cart.count);
  const dispatch = useDispatch();

  return (
    <div className="state-dock" aria-label="Redux state practice controls">
      <span className="dock-label"><ShoppingBag size={14} /> Redux cart</span>
      <span className="dock-count" data-testid="cart-count">{cartCount}</span>
      <button onClick={() => dispatch(removeItem())} aria-label="Remove item" data-testid="remove-cart-item">−</button>
      <button onClick={() => dispatch(addItem())} aria-label="Add item" data-testid="add-cart-item">+</button>
      <button className="dock-clear" onClick={() => dispatch(clearCart())} aria-label="Clear cart" data-testid="clear-cart">Clear</button>
    </div>
  );
}
