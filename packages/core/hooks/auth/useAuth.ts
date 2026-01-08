import { LoginUserInputs } from "@workspace/core/types/services/auth/auth.types";
import { signIn, signOut, useSession } from "next-auth/react";

export function useAuth(callBackUrl?: string) {
  const { data: session, status } = useSession();

  const isAuthLoading = status === "loading";
  const isAuthenticated = status === "authenticated";

  function logOut() {
    signOut();
  }

  async function loginWithEmailAndPassword({ ...inputs }: LoginUserInputs) {
    const { error } = await signIn("credentials", {
      ...inputs,
      redirect: false,
    });

    if (error) {
      if (error === "CredentialsSignin") {
        throw new Error("Invalid login details.");
      } else {
        throw new Error("Something went wrong while login.");
      }
    }
  }
  async function loginWithNonceToken(token: string) {
    await signIn("credentials", {
      token,
      redirect: false,
    });
  }

  async function socialLogin(provider: "google" | "apple") {
    try {
      await signIn(provider, {
        callbackUrl: callBackUrl ? callBackUrl : "/",
      });
    } catch (error) {
      throw new Error(`Something went wrong with ${provider} login.`);
    }
  }

  return {
    isAuthLoading,
    isAuthenticated,
    session,
    logOut,
    loginWithEmailAndPassword,
    socialLogin,
    loginWithNonceToken,
  };
}
