"use client";

import type { AuthProvider } from "@refinedev/core";
import Cookies from "js-cookie";

const mockUsers = [
  {
    name: "John Doe",
    email: "johndoe@mail.com",
    roles: ["admin"],
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Jane Doe",
    email: "janedoe@mail.com",
    roles: ["editor"],
    avatar: "https://i.pravatar.cc/150?img=1",
  },
];

export const authProviderClient: AuthProvider = {
  login: async ({ email, password, remember }) => {
    try {
      // Send login request to your backend API
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        // Login failed
        return {
          success: false,
          error: {
            name: "LoginError",
            message: data.error || "Invalid credentials",
          },
        };
      }

      // Save user info and tokens in cookies
      Cookies.set("auth", JSON.stringify(data.user), {
        expires: remember ? 30 : 1, // 30 days if "remember", otherwise 1 day
        path: "/",
      });

      Cookies.set("accessToken", data.accessToken, {
        expires: remember ? 30 : 1,
        path: "/",
      });

      Cookies.set("refreshToken", data.refreshToken, {
        expires: remember ? 30 : 1,
        path: "/",
      });

      // Return success for Refine
      return { success: true, redirectTo: "/" };
    } catch (error) {
      // Network or unexpected error
      return {
        success: false,
        error: { name: "LoginError", message: "Login failed" },
      };
    }
  },
  logout: async () => {
    Cookies.remove("auth", { path: "/" });
    Cookies.remove("accessToken", { path: "/" });
    Cookies.remove("refreshToken", { path: "/" });
    return {
      success: true,
      redirectTo: "/login",
    };
  },
  check: async () => {
    const auth = Cookies.get("auth");
    if (auth) {
      return {
        authenticated: true,
      };
    }

    return {
      authenticated: false,
      logout: true,
      redirectTo: "/login",
    };
  },
  getPermissions: async () => {
    const auth = Cookies.get("auth");
    if (auth) {
      const parsedUser = JSON.parse(auth);
      return parsedUser.roles;
    }
    return null;
  },
  getIdentity: async () => {
    const auth = Cookies.get("auth");
    if (auth) {
      const parsedUser = JSON.parse(auth);
      return parsedUser;
    }
    return null;
  },
  onError: async (error) => {
    if (error.response?.status === 401) {
      return {
        logout: true,
      };
    }

    return { error };
  },
};
