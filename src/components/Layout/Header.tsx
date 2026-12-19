import { useNavigate } from "react-router"
import { removeToken } from "../../token"

export default function Header() {
  const navigate = useNavigate()

  function logout() {
    removeToken()
    navigate("/login")
  }

  return (
    <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">
      <h2 className="text-lg font-semibold text-gray-800">
        Debt Management
      </h2>

      <button
        onClick={logout}
        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </header>
  )
}