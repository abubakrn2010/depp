
import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router'
import { saveToken } from '../../token'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const api = 'http://localhost:4000/api'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must contain at least 2 letters').max(20, 'Name must contain maximum 20 letters'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must contain at least 6 characters'),
})

type UserForm = z.infer<typeof registerSchema>

const Register = () => {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [strength, setStrength] = useState('Poor')

  const { register, handleSubmit, formState: { errors } } = useForm<UserForm>({
    resolver: zodResolver(registerSchema)
  })

  function updateStrength(val: string) {
    let score = 0

    if (val.length >= 6) score++
    if (val.length >= 10) score++
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++
    if (/[0-9]/.test(val) && /[^A-Za-z0-9]/.test(val)) score++

    if (!val || score <= 1) setStrength('Poor')
    else if (score === 2) setStrength('Fair')
    else if (score === 3) setStrength('Good')
    else setStrength('Strong')
  }

  async function RegisterFn(obj: UserForm) {
    try {
      const { data } = await axios.post(api + '/auth/register', obj)

      saveToken(data.accessToken, data.refreshToken)

      if (data.accessToken) {
        navigate('/')
      }
    } catch (error: any) {
      console.error(error)
    }
  }

  const onSubmit = (values: UserForm) => {
    RegisterFn(values)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <div className="mb-6 text-center">
            <div className="mb-[18px] flex justify-center">
          <svg width="48" height="44" viewBox="0 0 48 44" fill="none">
            <path d="M24 6V33M15 33H33M24 10L13 15M24 10L35 15" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 15L9 23H17L13 15Z" stroke="#374151" strokeWidth="1.8" strokeLinejoin="round"/>
            <path d="M35 15L31 23H39L35 15Z" stroke="#374151" strokeWidth="1.8" strokeLinejoin="round"/>
            <text x="24" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e3a8a">Debt</text>
          </svg>
        </div>
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="mt-2 text-sm text-gray-500">Create your account to get started</p>
        </div>

             <div className="mb-[26px] flex items-baseline justify-between gap-2 max-sm:flex-wrap">
          <h1 className="text-[21px] font-semibold tracking-tight"></h1>

          <Link to="/login" className="text-[13px] text-blue-500 hover:underline">
            Already have an account?
          </Link>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" placeholder="Enter your name" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500" {...register('name')} />
            {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" placeholder="Enter your email" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500" {...register('email')} />
            {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="mb-4">
            <label className="mb-2 block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password" className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-blue-500" {...register('password', {
                onChange: (e) => {
                  setPassword(e.target.value)
                  updateStrength(e.target.value)
                }
              })} />
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 4 10 7-.6 1.3-1.5 2.5-2.6 3.5" />
                    <path d="M6.6 6.6C4.4 7.8 2.8 9.7 2 12c1.5 3 5 7 10 7 1.1 0 2.1-.2 3.1-.6" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>

            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}

            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-gray-500">Password strength</span>
                <span className="font-medium text-gray-700">{strength}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-gray-200">
                <div className={`h-full rounded-full transition-all ${strength === 'Poor' ? 'w-1/4 bg-red-500' : strength === 'Fair' ? 'w-2/4 bg-yellow-500' : strength === 'Good' ? 'w-3/4 bg-blue-500' : 'w-full bg-green-500'}`}></div>
              </div>
            </div>
          </div>

          <p className="mb-5 text-xs leading-relaxed text-gray-600">By signing up, you agree to our <a href="#" className="text-blue-500 hover:underline">Terms of Service</a> and <a href="#" className="text-blue-500 hover:underline">Privacy Policy</a>.</p>

          <button type="submit" className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">Create Account</button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600">Already have an account? <Link to="/login" className="font-semibold text-blue-600 hover:underline">Sign in</Link></p>

      </div>
    </div>
  )
}

export default Register
