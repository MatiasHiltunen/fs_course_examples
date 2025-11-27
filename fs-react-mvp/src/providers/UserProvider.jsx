import { createContext, useState } from "react";

const UserContext = createContext();
const UserDispatchContext = createContext();

function UserProvider({ children }) {
  const [userData, setUserData] = useState({
    username: "testuser",
    id: 2,
  });

  return (
    <UserContext.Provider value={userData}>
      <UserDispatchContext.Provider value={setUserData}>
        {children}
      </UserDispatchContext.Provider>
    </UserContext.Provider>
  );
}

export {UserContext, UserDispatchContext, UserProvider}