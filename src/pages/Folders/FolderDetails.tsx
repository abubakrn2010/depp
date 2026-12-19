import { useParams, useNavigate } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { getFolder } from "../../api/folderApi"
import { getContacts } from "../../api/contactApi"
import { getDebts } from "../../api/debtApi"
import Loading from "../../components/UI/Loading"

export default function FolderDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: folder, isLoading } = useQuery({
    queryKey: ["folder", id],
    queryFn: () => getFolder(id!),
    enabled: !!id,
  })

  const { data: contacts } = useQuery({
    queryKey: ["contacts", "folder", id],
    queryFn: () => getContacts(id),
    enabled: !!id,
  })

  const { data: allDebts } = useQuery({
    queryKey: ["debts"],
    queryFn: () => getDebts(),
  })

  const contactIds = (contacts || []).map((contact: any) => contact.id)

  const debts = (allDebts || []).filter((debt: any) =>
    contactIds.includes(debt.contact_id)
  )

  if (isLoading) return <Loading />

  return (
    <div>
      <button
        onClick={() => navigate("/folders")}
        className="text-blue-600 mb-5"
      >
        ← Back to folders
      </button>

      <div className="bg-white border rounded-xl p-6 mb-6">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg"
            style={{ backgroundColor: folder?.color || "#2563eb" }}
          ></div>

          <h1 className="text-2xl font-bold">{folder?.name}</h1>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6 mb-6">
        <h2 className="text-xl font-semibold mb-5">Contacts in this folder</h2>

        {(contacts || []).length === 0 ? (
          <p className="text-gray-500">No contacts in this folder.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {(contacts || []).map((contact: any) => (
              <button
                key={contact.id}
                onClick={() => navigate(`/contacts/${contact.id}`)}
                className="text-left border rounded-lg p-4 hover:bg-gray-50"
              >
                <p className="font-medium">{contact.name}</p>
                <p className="text-sm text-gray-500">{contact.phone}</p>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-5">Debts in this folder</h2>

        {debts.length === 0 ? (
          <p className="text-gray-500">No debts in this folder.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-3">Contact</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {debts.map((debt: any) => {
                  const contact = contacts?.find(
                    (item: any) => item.id === debt.contact_id
                  )

                  return (
                    <tr key={debt.id} className="border-b last:border-0">
                      <td className="py-4">{contact?.name}</td>
                      <td className="py-4">
                        {Number(debt.amount).toLocaleString()} {debt.currency}
                      </td>
                      <td className="py-4 capitalize">{debt.status}</td>
                      <td className="py-4">
                        <button
                          onClick={() => navigate(`/debts/${debt.id}`)}
                          className="text-blue-600"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}