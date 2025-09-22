import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { API_ENDPOINTS } from "../config/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch(API_ENDPOINTS.LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }
  
      const userObj = {
        id: data.userId,
        username: data.username,
        email: data.email,
      };
  
      localStorage.setItem("user", JSON.stringify(userObj));
      localStorage.setItem("token", data.token);
      setUser(userObj);
  
      toast.success("Login successful!");
      return data;
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message);
      throw error;
    }
  };

  const register = async (username, email, password) => {
    try {
      const response = await fetch(API_ENDPOINTS.REGISTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      const userObj = {
        id: data.userId,
        username: data.username,
        email: data.email,
      };

      localStorage.setItem("user", JSON.stringify(userObj));
      localStorage.setItem("token", data.token);
      setUser(userObj);

      toast.success("Registration successful!");
      return data;
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.message);
      throw error;
    }
  };
  
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    toast.success("Logged out successfully");
  };

  const updateUserTopics = async (topicIds) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(API_ENDPOINTS.USER_TOPICS(user.id), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ topicIds }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update topics");
      }

      toast.success("Topics updated successfully!");
      return true;
    } catch (error) {
      toast.error(error.message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, updateUserTopics, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};
