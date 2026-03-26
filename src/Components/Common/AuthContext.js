import React, { createContext, useContext, useState } from "react";
import { useCookies } from "react-cookie";
import AuthenticationService from "./AuthenticationService";

export const AuthContext = createContext();

const AuthObject = new AuthenticationService();

export const AuthProvider = ({ children }) => {
  const [data, setData] = useState({
    user: {},
    auth: false,
  });
  const [masterTab, setMasterTab] = useState(0);
  const [NotificationModel, setNotificationModel] = useState([]);
  const [NotificationCount, setNotificationCount] = useState(0);

  const [cookies, setCookie, removeCookie] = useCookies([
    "email",
    "RoleName",
    "id",
    "username",
    "employeename",
    "token",
    "otpusername",
    "departmentid",
    "departmentfirstid",
    "departmentfirstname",
    "UserPrivileges",
    "KAPPU",
    "KAPPP",
  ]);

  const login = async (authentication) => {
    try {
      const res = await AuthObject.getData(authentication);
      const user = res.data;

      setData({ user, auth: true });
      setCookie("email", user.email, { path: "/" });
      setCookie("id", user.id, { path: "/" });
      setCookie("username", user.user_Name, { path: "/" });
      setCookie("employeename", user.employee_Name, { path: "/" });
      setCookie("token", user.token, { path: "/" });
      setCookie("departmentid", user.departmentids, { path: "/" });
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const logout = () => {
    setData({ user: {}, auth: false });
    const cookieKeys = [
      "username",
      "RoleName",
      "departmentid",
      "UserPrivileges",
      "KAPPU",
      "KAPPP",
      "id",
    ];

    cookieKeys.forEach((key) => removeCookie(key));
    localStorage.clear();
    // navigate('/login', { replace: true });
  };
  const handleMasterTabs = (tabNo) => {
    setMasterTab(tabNo);
  };

  return (
    <AuthContext.Provider
      value={{
        data,
        cookies,
        login,
        logout,
        setCookie,
        handleMasterTabs,
        NotificationModel,
        setNotificationModel,
        NotificationCount,
        setNotificationCount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  return useContext(AuthContext);
};

export const localData = {
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  get(key) {
    const stored = localStorage.getItem(key);
    if (stored === null) {
      return undefined;
    }
    try {
      return JSON.parse(stored);
    } catch (e) {
      // Handle JSON parsing error (e.g., log it, return undefined, etc.)
      console.error("Error parsing JSON from localStorage:", e);
      return undefined;
    }
  },
  remove(key) {
    localStorage.removeItem(key);
  },
};
