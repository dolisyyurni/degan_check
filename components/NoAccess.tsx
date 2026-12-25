import React from "react";
import {
  CardTitle,
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "./ui/card";
import Logo from "./Logo";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

const NoAccess = ({
  details = "Please log in to view your saved cart items and place your order.",
}: {
  details?: string;
}) => {
  return (
    <div className="flex items-center justify-center bg-shop_cream px-4 py-14 md:py-24">
      <Card className="w-full max-w-md rounded-3xl border border-shop_border bg-white p-6 shadow-sm">
        <CardHeader className="flex flex-col items-center space-y-3 text-center">
          <Logo />
          <CardTitle className="text-2xl font-extrabold text-darkColor">
            Welcome Back
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-5">
          <p className="text-center text-base leading-relaxed text-lightColor">
            {details}
          </p>
          <SignInButton mode="modal">
            <Button className="w-full" size="lg">
              Log In
            </Button>
          </SignInButton>
        </CardContent>

        <CardFooter className="flex flex-col space-y-3 border-t border-shop_border pt-5">
          <div className="text-center text-sm font-medium text-lightColor">
            New to Degan Check?
          </div>
          <SignUpButton mode="modal">
            <Button variant="outline" className="w-full" size="lg">
              Create an Account
            </Button>
          </SignUpButton>
        </CardFooter>
      </Card>
    </div>
  );
};

export default NoAccess;