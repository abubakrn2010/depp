import { useParams, useNavigate } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { getContact } from "../../api/contactApi"
import { getDebts } from "../../api/debtApi"
import Loading from "../../components/UI/Loading"

export default function ContactDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data: contact, isLoading } = useQuery({
    queryKey: ["contact", id],
    queryFn: () => getContact(id!),
    enabled: !!id,
  })

  const { data: debts } = useQuery({
    queryKey: ["debts", "contact", id],
    queryFn: () => getDebts({ contact_id: id }),
    enabled: !!id,
  })

  if (isLoading) return <Loading />

  return (
    <div>
      <button
        onClick={() => navigate("/contacts")}
        className="text-blue-600 mb-5"
      >
        ← Back to contacts
      </button>

      <div className="bg-white border rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-5">{contact?.name}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="font-medium">{contact?.phone || "-"}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{contact?.email || "-"}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Note</p>
            <p className="font-medium">{contact?.note || "-"}</p>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="text-xl font-semibold mb-5">Contact debts</h2>

        {(debts || []).length === 0 ? (
          <p className="text-gray-500">This contact has no debts.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-3">Amount</th>
                  <th className="py-3">Direction</th>
                  <th className="py-3">Due date</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {(debts || []).map((debt: any) => (
                  <tr key={debt.id} className="border-b last:border-0">
                    <td className="py-4">
                      {Number(debt.amount).toLocaleString()} {debt.currency}
                    </td>
                    <td className="py-4">
                      {debt.direction === "they_owe_me"
                        ? "They owe me"
                        : "I owe them"}
                    </td>
                    <td className="py-4">
                      {debt.due_date
                        ? new Date(debt.due_date).toLocaleDateString()
                        : "-"}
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
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}