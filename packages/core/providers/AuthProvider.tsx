"use client";

import { useAuth } from "@workspace/core/hooks/auth/useAuth";
import { api } from "@workspace/core/lib/API";
import { GetUserResponse } from "@workspace/core/types/services/auth/auth.types";
import { useEffect } from "react";

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, logOut, isAuthLoading, session } = useAuth();

  async function checkAuth() {
    try {
      const data = await api<GetUserResponse>("/user", session?.accessToken);
      if (!data?.status) {
        logOut();
      }
    } catch (error) {
      if (error instanceof Error && error.message === "Unauthenticated.") {
        logOut();
      }
    }
  }

  useEffect(() => {
    if (isAuthLoading) return;
    if (isAuthenticated) {
      checkAuth();
    }
  }, [isAuthenticated]);

  return <>{children}</>;
}

export default AuthProvider;
