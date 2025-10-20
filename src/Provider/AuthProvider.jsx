import React, { createContext } from "react";
const AuthContext = createContext(null);
const AuthProvider = ({ children }) => {
  const authInfo = {
    name: "naim",
    age: 20,
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
