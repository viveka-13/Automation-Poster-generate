"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Lock, User } from "lucide-react";
import { login, signup } from "@/app/actions/auth";

interface AuthFormProps {
  type: "login" | "signup";
}

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(event.currentTarget);
    
    try {
      if (type === "login") {
        const { error } = await login(formData);
        if (error) {
          toast.error(error);
        } else {
          toast.success("Successfully logged in");
          router.push("/dashboard");
        }
      } else {
        const { error } = await signup(formData);
        if (error) {
          toast.error(error);
        } else {
          toast.success("Account created successfully. You can now log in.");
          router.push("/dashboard");
        }
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {type === "signup" && (
        <Input
          id="fullName"
          name="fullName"
          placeholder="Full Name"
          type="text"
          required
          leftIcon={<User className="w-4 h-4" />}
        />
      )}
      <Input
        id="email"
        name="email"
        placeholder="name@example.com"
        type="email"
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect="off"
        required
        leftIcon={<Mail className="w-4 h-4" />}
      />
      <Input
        id="password"
        name="password"
        placeholder="Password"
        type="password"
        autoComplete={type === "login" ? "current-password" : "new-password"}
        required
        leftIcon={<Lock className="w-4 h-4" />}
      />
      
      <Button className="w-full" type="submit" isLoading={isLoading}>
        {type === "login" ? "Sign In" : "Sign Up"}
      </Button>

      <div className="text-center text-sm text-[var(--color-text-secondary)] mt-4">
        {type === "login" ? (
          <>
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-[var(--color-primary)] hover:underline font-medium">
              Sign up
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-[var(--color-primary)] hover:underline font-medium">
              Sign in
            </Link>
          </>
        )}
      </div>
    </form>
  );
}
