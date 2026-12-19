import { useEffect } from 'react'

import { getToken } from '../token'
import { useNavigate } from 'react-router'

const Auth = ({ children }: any) => {
  const token = getToken()
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) {
      navigate('/login')
    }
  }, [navigate, token])

  if (!token) {
    return null
  }

  return (
    <>
      {children}
    </>
  )
}

export default Auth