import { useState } from "react"

import { Link, useNavigate } from "react-router-dom"

import API from "../services/api"

function Register() {

  // ----------------------------- State -----------------------------

  const [name, setName] = useState("")

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  // ----------------------------- Navigation -----------------------------

  const navigate = useNavigate()

  // ----------------------------- Register Function -----------------------------

  const handleRegister = async (e) => {

    e.preventDefault()

    try {

      const response = await API.post(
        "/auth/register/",
        {
          name,
          email,
          password
        }
      )

      console.log(response.data)

      alert("Registration successful")

      navigate("/")

    } catch (error) {

      console.log(error)

      alert("Registration failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">

      <div className="bg-slate-900 p-8 rounded-2xl w-[400px] shadow-lg border border-slate-800">

        <h1 className="text-3xl font-bold mb-2 text-center">
          Create Account
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Start growing your business
        </p>

        <form
          onSubmit={handleRegister}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Enter your name"

            value={name}

            onChange={(e) => setName(e.target.value)}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <input
            type="email"
            placeholder="Enter your email"

            value={email}

            onChange={(e) => setEmail(e.target.value)}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Enter your password"

            value={password}

            onChange={(e) => setPassword(e.target.value)}

            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg font-semibold"
          >
            Register
          </button>

        </form>

        <p className="text-slate-400 text-center mt-6">

          Already have an account?{" "}

          <Link
            to="/"
            className="text-blue-500 hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Register