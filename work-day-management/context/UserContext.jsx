import { useContext } from "react";
import { createContext, useState } from "react";

const UserContext = createContext();

export const useContextPivider = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useContextPivider must use within ContextProvider");
  }
  return context;
};

export const ContextProvider = ({ children }) => {

  const [user, setUser] = useState({
    name:"",
    email:""
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};
