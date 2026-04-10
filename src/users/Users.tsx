import React, { useEffect, useState } from "react";

export const Users = ({ showUserDetails }: any) => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await fetch(
      "https://6809f20f1f1a52874cde736e.mockapi.io/api/users/users"
    );
    const usersData = await response.json();
    console.log("usersData", usersData);
    setUsers(usersData || []);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h5>Example: Without Redux, and only using the local state</h5>
      <table width={"100%"}>
        {users?.map((user: any) => {
          return (
            <tr onClick={() => showUserDetails(user.id)}>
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
