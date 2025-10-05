import { combineReducers } from "redux";
import handleCart from "./handleCart";
import authReducer from "./authReducer";

// Combine all reducers into a root reducer
const rootReducer = combineReducers({
  cart: handleCart, // cart state handled here
  auth: authReducer, // auth state handled here
});

export default rootReducer;
