import React, { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import PasswordInput from "../ui/PasswordInput";
import SparkleIcon from "../ui/SparkleIcon";
import { Link } from "react-router-dom";

type AuthSubmitData = {
  email: string;
  password: string;
  username?: string;
  confirmPassword?: string;
};

type Props = {
  mode: "login" | "register";
  onSubmit: (data: AuthSubmitData) => Promise<void> | void;
};

export default function AuthForm({ mode, onSubmit }: Props) {
  const isLogin = mode === "login";

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); 
    setError(null);

    if (!email.trim() || !password) {
      setError("Email and password are required");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setSubmitting(true);

      if (isLogin) {
        await onSubmit({ email: email.trim(), password });
      } else {
        await onSubmit({
          email: email.trim(),
          password,
          username: username.trim() || undefined,
          confirmPassword,
        });
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="text-left" onSubmit={handleSubmit}>
      <div className="space-y-1">
        <div className="text-sm text-gray-900">Welcome !</div>

        <h1 className="text-[26px] font-extrabold text-gray-950 leading-[1.1]">
          {isLogin ? "Sign in to" : "Sign up to"}
        </h1>

        <div className="flex items-center gap-1 text-[12px] text-gray-600">
          get things done
          <SparkleIcon />
        </div>
      </div>

      <label className="block mt-6">
        <span className="block text-[11px] font-medium text-gray-900 mb-2">
          Enter your email
        </span>
        <Input
          type="email"
          placeholder="yours@example.com"
          value={email}
          disabled={submitting}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setEmail(e.target.value)
          }
        />
      </label>

      {!isLogin && (
        <label className="block mt-5">
          <span className="block text-[11px] font-medium text-gray-900 mb-2">
            Enter your user name
          </span>
          <Input
            placeholder="task master"
            value={username}
            disabled={submitting}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setUsername(e.target.value)
            }
          />
        </label>
      )}

      <label className="block mt-5">
        <span className="block text-[11px] font-medium text-gray-900 mb-2">
          Enter your password
        </span>
        <PasswordInput
          value={password}
          disabled={submitting}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setPassword(e.target.value)
          }
        />
      </label>

      {!isLogin && (
        <label className="block mt-5">
          <span className="block text-[11px] font-medium text-gray-900 mb-2">
            Confirm your password
          </span>
          <PasswordInput
            value={confirmPassword}
            disabled={submitting}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setConfirmPassword(e.target.value)
            }
          />
        </label>
      )}

      {error && <div className="mt-4 text-[11px] text-red-600">{error}</div>}

      <Button className="mt-6 w-full" type="submit" disabled={submitting}>
        {submitting ? "Please wait..." : isLogin ? "Login" : "Register"}
      </Button>

      <div className="mt-4 text-center text-[11px] text-gray-500">
        {isLogin ? (
          <>
            Don&apos;t have an Account ?{" "}
            <Link
              to="/register"
              className="text-emerald-500 font-semibold hover:underline"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            Already have an Account ?{" "}
            <Link
              to="/login"
              className="text-emerald-500 font-semibold hover:underline"
            >
              Login
            </Link>
          </>
        )}
      </div>
    </form>
  );
}
