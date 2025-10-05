// Action Type Constants
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGOUT = "LOGOUT";

// Initial State
const initialState = {
  isAuthenticated: !!sessionStorage.getItem("user"),
  user: JSON.parse(sessionStorage.getItem("user")) || null,
};

// Auth Reducer
const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      // Save the user info to sessionStorage (can also save tokens if applicable)
      sessionStorage.setItem("user", JSON.stringify(action.payload));
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };

    case LOGOUT:
      // Remove user from sessionStorage and reset auth state
      sessionStorage.removeItem("user");
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };

    default:
      return state;
  }
};

export default authReducer;
