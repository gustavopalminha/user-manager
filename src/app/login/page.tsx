"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { LoginOutputSchemaType } from "@/components/actions/login.types";
import { doLogin } from "@/components/actions/login.actions";

const initialState: LoginOutputSchemaType = {};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(doLogin, initialState);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full py-8">
      <h1 className="text-2xl font-semibold mb-6">User account</h1>

      <form
        action={formAction}
        className="w-full max-w-sm space-y-4 border border-border p-6 rounded-md bg-card shadow-sm"
      >
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="Enter your username"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between pt-4">
          <Button type="submit" disabled={pending}>Submit</Button>
        </div>

        {/* Error message */}
        {state?.error && (
          <p className="text-sm text-destructive mt-2 text-center">{state?.error}</p>
        )}
      </form>
    </div>
  );
}