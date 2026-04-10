import React, { useEffect, useState } from "react";

export const UserDetails = ({ userId }: any) => {
  const [userDetail, setUserDetail] = useState({});

  const fetchUserDetails = async (userId: any) => {
    setUserDetail({ name: "test", age: 23, userId: userId });
  };

  useEffect(() => {
    if (userId) {
      fetchUserDetails(userId);
    }
  }, [userId]);

  return (
    <div>
      name:{userDetail?.name} , age{userDetail?.age}, userId:
      {userDetail?.userId}
    </div>
  );
};
