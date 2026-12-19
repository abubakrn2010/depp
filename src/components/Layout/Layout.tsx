import { Outlet, Navigate } from "react-router"
import Sidebar from "./Sidebar"
import Header from "./Header"
import { getToken } from "../../token"

export default function Layout() {
  const token = getToken()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Header />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}