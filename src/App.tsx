import "./App.css";
import { Provider } from "react-redux";
// import { store } from "./redux/store";
import { store } from "./redux-toolkit/store";
import { UsersWithReduxThunk } from "./users/Users_with_ReduxThunk";
import { UsersWithRedux } from "./users/Users_with_Redux";
import { UsersWithReduxToolkit } from "./users-toolkit/Users_toolkit";
import { Users } from "./users";
import { UserDetails } from "./users/UserDetail";
import { useState } from "react";

function App() {
  const [userId, setUserID] = useState("");

  const showUserDetails = (userId: any) => {
    console.log("!!!!!", userId);
    setUserID(userId);
  };
  return (
    <>
      <Provider store={store}>
        <div>
          {/* <Users showUserDetails={showUserDetails} /> */}
          {/* <UsersWithRedux /> */}
          {/* <UsersWithReduxThunk /> */}
          <UsersWithReduxToolkit />
          {/* <UserDetails userId={userId} /> */}
        </div>
      </Provider>
    </>
  );
}

export default App;
