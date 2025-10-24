import { createContext, useState } from "react";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({});
  
  // Safe initialization of persist state from localStorage
  const [persist, setPersist] = useState(() => {
    try {
      const stored = localStorage.getItem("persist");
      // Check for null, undefined, or the literal string "undefined"
      if (!stored || stored === "undefined") {
        return false;
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error("Error parsing persist from localStorage:", error);
      return false;
    }
  });

  return (
    <AuthContext.Provider value={{ auth, setAuth,persist,setPersist }}>
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;
