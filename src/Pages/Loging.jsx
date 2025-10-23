import React, { useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthProvider";

const Login = () => {
  const [error, setError] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const { signIn, googleLogin } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((res) => {
        setError("");
        navigate(location.state?.from || "/");
      })
      .catch((error) => {
        setError(error.code);
      });
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then(() => {
        navigate(location.state?.from || "/");
      })
      .catch((err) => setError(err.message));
  };

  const handleForgotPassword = () => {
    navigate("/auth/forgot-password", { state: { email: emailInput } });
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm py-6 shadow-2xl">
        <h1 className="text-center font-semibold text-xl mb-4">
          Login to your account
        </h1>

        <form onSubmit={handleSignIn} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              required
            />

            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Password"
              required
            />

            <div className="text-right">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="link link-hover text-sm text-blue-500"
              >
                Forgot password?
              </button>
            </div>

            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <button type="submit" className="btn btn-neutral mt-4 w-full">
              Login
            </button>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn btn-outline mt-2 w-full"
            >
              Continue with Google
            </button>

            <p className="my-3 text-center text-sm">
              Don’t Have An Account?{" "}
              <Link to="/auth/registration" className="text-blue-500">
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
