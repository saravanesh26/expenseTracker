import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  getSummary,
  login as loginRequest,
  logout as logoutRequest,
} from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState({
    status: "loading",
    error: null,
  });

  useEffect(() => {
    let active = true;

    getSummary()
      .then(() => {
        if (active) {
          setAuthState({ status: "authenticated", error: null });
        }
      })
      .catch(() => {
        if (active) {
          setAuthState({ status: "anonymous", error: null });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      status: authState.status,
      error: authState.error,
      async login(username, password) {
        await loginRequest(username, password);
        setAuthState({ status: "authenticated", error: null });
      },
      async logout() {
        await logoutRequest();
        setAuthState({ status: "anonymous", error: null });
      },
    }),
    [authState.error, authState.status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
