// Cart Reducer
import { ADD_ITEM, DEL_ITEM, CLEAR_CART } from "../action";  // Adjust path accordingly

const getInitialCart = () => {
  try {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  } catch (err) {
    console.error("Failed to parse cart from localStorage:", err);
    return [];
  }
};

const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (err) {
    console.error("Failed to save cart to localStorage:", err);
  }
};

const handleCart = (state = getInitialCart(), action) => {
  const product = action.payload;
  let updatedCart = [...state];

  switch (action.type) {
    case ADD_ITEM: {
      const existingItemIndex = state.findIndex((item) => item.id === product.id);

      if (existingItemIndex !== -1) {
        updatedCart[existingItemIndex] = {
          ...state[existingItemIndex],
          qty: state[existingItemIndex].qty + 1,
        };
      } else {
        updatedCart.push({ ...product, qty: 1 });
      }
      saveCartToStorage(updatedCart);
      return updatedCart;
    }

    case DEL_ITEM: {
      const existingItemIndex = state.findIndex((item) => item.id === product.id);

      if (existingItemIndex === -1) return state;

      const updatedItem = { ...state[existingItemIndex] };

      if (updatedItem.qty === 1) {
        updatedCart = updatedCart.filter((item) => item.id !== product.id);
      } else {
        updatedItem.qty -= 1;
        updatedCart[existingItemIndex] = updatedItem;
      }
      saveCartToStorage(updatedCart);
      return updatedCart;
    }

    case CLEAR_CART:
      saveCartToStorage([]);
      return [];

    default:
      return state;
  }
};

export default handleCart;
