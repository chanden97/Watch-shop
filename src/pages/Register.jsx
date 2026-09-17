import { Link } from "react-router-dom";

export default function Register() {

  const handleRegister = (e) => {
    e.preventDefault();

    alert("Account created! Frontend demo.");
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-6">

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >

        <h1 className="text-3xl font-bold text-center">
          Create Account
        </h1>

        <input
          placeholder="Full Name"
          className="w-full border rounded-xl px-4 py-3 mt-8"
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-xl px-4 py-3 mt-4"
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
          Register
        </button>

        <p className="text-center mt-5">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-bold underline"
          >
            Login
          </Link>

        </p>

      </form>

    </section>
  );
}