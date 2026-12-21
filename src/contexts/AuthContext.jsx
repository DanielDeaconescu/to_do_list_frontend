import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useCsrf } from "./CsrfContext";
import { getCsrfToken } from "../helpers/getCsrfToken";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const API_URL = import.meta.env.VITE_APP_URL;
  const [auth, setAuth] = useState({ isAuthenticated: false, user: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [validationError, setValidationError] = useState("");
  

  const csrfToken = useCsrf();

    const getUser = useCallback(async () => {
        try {
        const res = await fetch(`${API_URL}/user`, {
            credentials: "include",
        });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Something went wrong!");
        }
        const fetchedUser = await res.json();
        console.log("fetched user: ", fetchedUser);

        setAuth({ isAuthenticated: true, user: fetchedUser.user });
        setLoading(false);

        // return auth.user;

        } catch (err) {
        console.log(err);
        }
    }, [API_URL]);
    

    useEffect(() => {
      getUser();
    }, [getUser]);

  useEffect(() => {
    fetch(`${API_URL}/status`, {
      credentials: "include",
      headers: { "csrf-token": csrfToken },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("user after fetch to /status: ", data.user);
        setAuth({ isAuthenticated: data.isAuthenticated, user: data.user });
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setLoading(false);
      });
  }, [API_URL, csrfToken]);

  const currentUser = auth.user;
  console.log("currentUser in useAuth: ", currentUser);

  useEffect(() => {
    getCsrfToken();
  }, [])

   async function login (credentials) {
     try {
      const csrfToken = await getCsrfToken();

      const result = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      if (!result.ok) {
        const errorData = await result.json();
        setError(errorData.errors ? errorData.errors : "");
        setValidationError(errorData.errorsV ? errorData.errorsV : "");
        throw new Error(errorData.message || "Something went wrong!");
      }

      const data = await result.json();
      setAuth({isAuthenticated: data.isAuthenticated, user: data.user});
      
    } catch (err) {
      console.log(err);
    }
  };
  
  async function logout() {
    try {
      const csrfToken = await getCsrfToken();

      const res = await fetch(`${API_URL}/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": csrfToken,
        },
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Something went wrong!");
      }

      await res.json();
      setAuth({isAuthenticated: false});
      
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <AuthContext.Provider
      value={{ auth, login, logout, loading, currentUser, error, validationError, getUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
