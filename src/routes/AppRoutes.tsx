import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

import Login from "../Auth/Login/Login"
import Register from "../Auth/Register/Register"
import Layout from "../components/Layout/Layout"

import Dashboard from "../pages/Dashboard/Dashboard"
import Debts from "../pages/Debts/Debts"
import DebtDetails from "../pages/Debts/DebtDetails"
import Contacts from "../pages/Contacts/Contacts"
import ContactDetails from "../pages/Contacts/ContactDetails"
import Folders from "../pages/Folders/Folders"
import FolderDetails from "../pages/Folders/FolderDetails"
import Archive from "../pages/Archive/Archive"
import Profile from "../pages/Profile/Profile"

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "debts", element: <Debts /> },
      { path: "debts/:id", element: <DebtDetails /> },
      { path: "contacts", element: <Contacts /> },
      { path: "contacts/:id", element: <ContactDetails /> },
      { path: "folders", element: <Folders /> },
      { path: "folders/:id", element: <FolderDetails /> },
      { path: "archive", element: <Archive /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  {
    path: "*",
    element: <div className="p-10 text-center text-2xl">NOT FOUND</div>,
  },
])

export default function AppRoutes() {
  return <RouterProvider router={router} />
}