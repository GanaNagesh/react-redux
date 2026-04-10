import { combineReducers } from "redux";

const users = (state = {}, action: any) => {
  switch (action.type) {
    case "FETCH_USERS":
      return {
        ...state,
        users: action.payload,
        isLoadingUsers: false
      };
    case "FETCH_USERS_LOADING":
      return {
        ...state,
        isLoadingUsers: true
      };
    default:
      return state;
  }
};

export default combineReducers({
  users
});
