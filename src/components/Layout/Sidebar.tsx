import { NavLink } from "react-router"

const links = [
  { name: "Dashboard", path: "/" },
  { name: "Debts", path: "/debts" },
  { name: "Contacts", path: "/contacts" },
  { name: "Folders", path: "/folders" },
  { name: "Archive", path: "/archive" },
  { name: "Profile", path: "/profile" },
]

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 p-5">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">
        Debt Manager
      </h1>

      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `px-4 py-3 rounded-lg ${
                isActive
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}