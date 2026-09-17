import { Link } from "react-router-dom";

export default function Login() {

  const handleLogin = (e) => {
    e.preventDefault();

    alert("Login successful! Frontend demo.");
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >

        <h1 className="text-3xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Login to your WATCHLY account
        </p>

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-xl px-4 py-3 mt-8"
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-xl px-4 py-3 mt-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-full mt-6"
        >
          Login
        </button>

        <p className="text-center mt-5">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-bold underline"
          >
            Register
          </Link>

        </p>

      </form>

    </section>
  );
}