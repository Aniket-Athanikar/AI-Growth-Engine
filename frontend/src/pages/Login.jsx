import { useState, useContext } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"
import { AuthContext } from "../context/AuthContext"

function Login() {

  // ----------------------------- State -----------------------------

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  // ----------------------------- Context -----------------------------

  const { login } = useContext(AuthContext)

  // ----------------------------- Navigation -----------------------------

  const navigate = useNavigate()

  // ----------------------------- Login Function -----------------------------

  const handleLogin = async (e) => {

    e.preventDefault()

    try {

      const response = await API.post(
        "/auth/login/",
        {
          email,
          password
        }
      )

      console.log(response.data)

      // Store JWT token
      login(response.data.token)

      // Redirect to dashboard
      navigate("/dashboard")

    } catch (error) {

      console.log(error)

      alert("Invalid email or password")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <div className="bg-slate-900 p-8 rounded-2xl w-[400px] shadow-lg border border-slate-800">

        {/* Heading */}

        <h1 className="text-3xl font-bold mb-2 text-center">
          AI Growth Engine
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Welcome back
        </p>

        {/* Login Form */}

        <form
          onSubmit={handleLogin}
          className="space-y-4"
        >

          {/* Email Input */}

          <input
            type="email"
            placeholder="Enter your email"

            value={email}

            onChange={(e) => setEmail(e.target.value)}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          {/* Password Input */}

          <input
            type="password"
            placeholder="Enter your password"

            value={password}

            onChange={(e) => setPassword(e.target.value)}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          {/* Login Button */}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-semibold"
          >
            Login
          </button>

        </form>

        {/* Register Link */}

        <p className="text-slate-400 text-center mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-blue-500 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Login