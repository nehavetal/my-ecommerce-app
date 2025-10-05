// Action Types
export const ADD_ITEM = "ADD_ITEM";
export const DEL_ITEM = "DEL_ITEM";
export const CLEAR_CART = "CLEAR_CART";

// Add Item Action Creator
export const addCart = (product) => ({
  type: ADD_ITEM,
  payload: product,
});

// Remove Item Action Creator
export const delCart = (product) => ({
  type: DEL_ITEM,
  payload: product,
});

// Clear Cart Action Creator
export const clearCart = () => ({
  type: CLEAR_CART,
});
