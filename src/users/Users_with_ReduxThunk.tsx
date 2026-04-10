import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../redux/actions";

export const UsersWithReduxThunk = () => {
  const dispatch = useDispatch();
  const { users } = useSelector((state: any) => state?.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  return (
    <div>
      <table width={"100%"}>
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
