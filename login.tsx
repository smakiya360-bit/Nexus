import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    alert(`Logging in with ${email}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 to-indigo-500 text-white">
      <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl shadow-lg w-80 animate-fade-in">
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 rounded bg-white bg-opacity-20 text-white placeholder-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 rounded bg-white bg-opacity-20 text-white placeholder-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-700 py-2 rounded hover:bg-indigo-800 transition-colors"
        >
          Login
        </button>
      </div>
    </div>
  )
}