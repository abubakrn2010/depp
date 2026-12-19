
import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { getDashboard } from "../../api/dashboardApi"
import { getContacts } from "../../api/contactApi"
import { addDebt } from "../../api/debtApi"

import StatCard from "../../components/UI/StatCard"
import Loading from "../../components/UI/Loading"
import Modal from "../../components/UI/Modal"
import DebtForm from "../../components/Forms/DebtForm"

export default function Dashboard() {
  const [open, setOpen] = useState(false)

  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  })

  const { data: contacts } = useQuery({
    queryKey: ["contacts"],
    queryFn: () => getContacts(),
  })

  const addMutation = useMutation({
    mutationFn: addDebt,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["debts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      setOpen(false)
    },
  })

  if (isLoading) return <Loading />

  const totals = data?.totals
  const outstanding = data?.outstanding
  const counts = data?.counts
  const upcoming = data?.upcoming_due || []

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Overview of your debts and payments
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Debt
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="They owe me"
          value={totals?.they_owe_me?.toLocaleString() ?? "0"}
        />

        <StatCard
          title="I owe them"
          value={totals?.i_owe_them?.toLocaleString() ?? "0"}
        />

        <StatCard
          title="Net balance"
          value={outstanding?.net_balance?.toLocaleString() ?? "0"}
        />

        <StatCard title="Contacts" value={data?.contacts_count ?? 0} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
        <StatCard title="Pending debts" value={counts?.pending ?? 0} />
        <StatCard title="Partial debts" value={counts?.partial ?? 0} />
        <StatCard title="Paid debts" value={counts?.paid ?? 0} />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl mt-8 p-6">
        <h2 className="text-lg font-semibold mb-5">Upcoming due dates</h2>

        {upcoming.length === 0 ? (
          <p className="text-gray-500">No upcoming payments.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-3">Contact</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Direction</th>
                  <th className="py-3">Due date</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {upcoming.map((item: any) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="py-4">{item.contact_name}</td>
                    <td className="py-4">
                      {item.amount?.toLocaleString()} {item.currency}
                    </td>
                    <td className="py-4">
                      {item.direction === "they_owe_me"
                        ? "They owe me"
                        : "I owe them"}
                    </td>
                    <td className="py-4">
                      {item.due_date
                        ? new Date(item.due_date).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="py-4 capitalize">{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={open} close={() => setOpen(false)}>
        <h2 className="text-xl font-semibold mb-5">Add Debt</h2>

        <DebtForm
          contacts={contacts || []}
          submit={(values: any) => addMutation.mutate(values)}
          close={() => setOpen(false)}
        />
      </Modal>
    </div>
  )
}
