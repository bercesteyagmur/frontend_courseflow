import js from "@eslint/js";
import { createContext, useState } from "react";
import json from "json-bigint";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({});
  const [persist, setPersist] = useState(json.parse(localStorage.getItem("persist")) || false);

  return (
    <AuthContext.Provider value={{ auth, setAuth,persist,setPersist }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;