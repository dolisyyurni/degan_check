import React from "react";
import { SignInButton } from "@clerk/nextjs";
import { User } from "lucide-react";

const SignIn = () => {
  return (
    <SignInButton mode="modal">
      <button
        type="button"
        className="inline-flex h-11 items-center gap-2 rounded-xl bg-shop_dark_green px-3.5 sm:px-4 text-sm font-bold text-white shadow-sm hover:bg-shop_light_green hoverEffect"
      >
        <User className="h-4 w-4 shrink-0" />
        <span>Login</span>
      </button>
    </SignInButton>
  );
};

export default SignIn;