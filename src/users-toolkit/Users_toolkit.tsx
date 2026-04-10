import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  fetchUsersFun,
  updateUserLoading
} from "../redux-toolkit/usersSlice";

export const UsersWithReduxToolkit = () => {
  const dispatch = useDispatch();
  const { users, isLoading } = useSelector((state: any) => state?.users);
  // const fetchUsers = async () => {
  //   dispatch(updateUserLoading(true));
  //   const response = await fetch(
  //     "https://6809f20f1f1a52874cde736e.mockapi.io/api/users/users"
  //   );
  //   const usersData = await response.json();
  //   dispatch(fetchUsersFun(usersData));
  // };
  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <div>
      <table width={"100%"}>
        {isLoading && <h1>...Loading</h1>}
        {users?.map((user: any) => {
          return (
            <tr key={user.id}>
              <td>
                <img width={"30px"} height={"30px"} src={user.avatar} />
              </td>
              <td width={"100px"}>{user.id}</td>
              <td width={"150px"}>{user.name}</td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};
