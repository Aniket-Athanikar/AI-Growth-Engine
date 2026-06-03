import { Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import AIGenerator from "./pages/AIGenerator"

import ProtectedRoute from "./routes/ProtectedRoute"
import Campaigns from "./pages/Campaigns"

function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-generator"
          element={
            <ProtectedRoute>
              <AIGenerator />
            </ProtectedRoute>
          }
        />
        <Route
          path="/campaigns"
          element={
          <Campaigns />
        }
        />

      </Routes>

    </div>
  )
}

export default App