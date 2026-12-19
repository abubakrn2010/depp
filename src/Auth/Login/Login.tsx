
import { useState } from 'react'
import axios from 'axios'
import { saveToken } from '../../token'
import { Link, useNavigate } from 'react-router'

const api = 'http://localhost:4000/api'

const Login = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  async function LoginFn(obj: any) {
    try {
      const { data } = await axios.post(api + '/auth/login', obj)
      saveToken(data.accessToken, data.refreshToken)

      if (data.accessToken) {
       navigate('/')
      }
    } catch (error: any) {
      console.error(error)
    }
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()

    let obj = { email: e.target.email.value, password: e.target.password.value }
    LoginFn(obj)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fbfbfc] bg-[radial-gradient(circle_at_12%_92%,rgba(244,198,196,0.42)_0%,transparent_34%),radial-gradient(circle_at_26%_84%,rgba(203,224,212,0.35)_0%,transparent_32%),radial-gradient(circle_at_96%_14%,rgba(248,223,195,0.48)_0%,transparent_34%),radial-gradient(circle_at_80%_10%,rgba(226,232,248,0.32)_0%,transparent_28%),linear-gradient(180deg,#fcfcfd_0%,#f8f7f6_100%)] p-6 font-sans text-gray-900">
      <main className="w-full max-w-[416px] rounded-lg border border-gray-100 bg-white px-[38px] py-9 shadow-[0_2px_14px_rgba(15,23,42,0.025)]">
        <div className="mb-[18px] flex justify-center">
          <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
            <path d="M24 6V33M15 33H33M24 10L13 15M24 10L35 15" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 15L9 23H17L13 15Z" stroke="#374151" strokeWidth="1.8" strokeLinejoin="round"/>
            <path d="M35 15L31 23H39L35 15Z" stroke="#374151" strokeWidth="1.8" strokeLinejoin="round"/>
            <text x="24" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e3a8a">Debt</text>
          </svg>
        </div>

        <div className="mb-6 flex items-baseline justify-between gap-2">
          <h1 className="text-xl font-semibold tracking-tight">Login</h1>
          <Link to="/register" className="text-xs text-blue-500 hover:underline">Don't have an account?</Link>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-[18px]">
            <label className="mb-[7px] block text-[12.5px] font-medium text-gray-700">Email</label>
            <input type="text" name="email" placeholder="Enter your email" autoComplete="email" required className="h-11 w-full rounded-md border border-gray-300 bg-white px-[13px] text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/>
          </div>

          <div>
            <label className="mb-[7px] block text-[12.5px] font-medium text-gray-700">Password</label>
            <div className="relative flex items-center">
              <input type={showPassword ? 'text' : 'password'} name="password" placeholder="Enter your password" autoComplete="current-password" required className="h-11 w-full rounded-md border border-gray-300 bg-white px-[13px] pr-10 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"/>
              <button type="button" className="absolute right-3 text-gray-500 hover:text-gray-800" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 002.8 2.8"/><path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 9 7 9 7a16 16 0 01-3 3.8"/><path d="M6.6 6.6C4.1 8.2 3 12 3 12s4 7 9 7a9.8 9.8 0 004-.8"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
          </div>

          <div className="mb-[22px] mt-2 flex justify-end">
            <p className="text-xs text-gray-700 hover:underline">Forgot Password?</p>
          </div>

       

          <button type="submit" className="h-[42px] w-full rounded-md bg-blue-500 text-sm font-medium text-white transition hover:bg-blue-600 active:bg-blue-700">Login</button>
        </form>
      </main>
    </div>
  )
}

export default Login
