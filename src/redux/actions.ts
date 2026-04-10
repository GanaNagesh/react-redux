export const fetchUsersAction = (payload: any) => {
  return {
    type: "FETCH_USERS",
    payload
  };
};

export const fetchUsers = (): any => {
  return async function (dispatch: any, getState: any) {
    try {
      const response = await fetch(
        "https://6809f20f1f1a52874cde736e.mockapi.io/api/users/users"
      );
      const usersData = await response.json();
      console.log("@@@usersData", usersData);
      dispatch(fetchUsersAction(usersData));
    } catch (e) {}
  };
};
