import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

import { login } from "../services/auth.service";
import {useAuth} from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();

  const { login: authLogin } = useAuth();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response =
        await login(formData);

      authLogin(
        response.data.user,
        response.data.token
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue"
    >
      {error && (
        <div
          className="
            mb-4
            bg-red-500/10
            border
            border-red-500/30
            text-red-400
            p-3
            rounded-xl
          "
        >
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
      >
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <Button loading={loading}>
          Login
        </Button>
      </form>

      <p
        className="
          mt-6
          text-center
          text-zinc-400
        "
      >
        Don't have an account?{" "}
        <Link
          to="/register"
          className="
            text-pink-400
            hover:text-pink-300
          "
        >
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;