
import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router"

import { getDebts, addDebt, editDebt, deleteDebt } from "../../api/debtApi"
import { getContacts } from "../../api/contactApi"

import Modal from "../../components/UI/Modal"
import Loading from "../../components/UI/Loading"
import DebtForm from "../../components/Forms/DebtForm"

export default function Debts() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data: debts, isLoading } = useQuery({
    queryKey: ["debts"],
    queryFn: () => getDebts(),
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

  const editMutation = useMutation({
    mutationFn: (values: any) => editDebt(selected.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["debts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      setOpen(false)
      setSelected(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteDebt,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["debts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
    },
  })

  if (isLoading) return <Loading />

  function saveDebt(values: any) {
    if (selected) {
      editMutation.mutate(values)
    } else {
      addMutation.mutate(values)
    }
  }

  function openEdit(debt: any) {
    setSelected({
      ...debt,
      contact_id: debt.contact_id,
      amount: String(debt.amount),
      due_date: debt.due_date ? debt.due_date.slice(0, 10) : "",
    })

    setOpen(true)
  }

  function closeModal() {
    setOpen(false)
    setSelected(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-2xl font-bold">Debts</h1>
          <p className="text-gray-500 mt-1">Manage all your debts</p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Debt
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-sm text-gray-500">
              <th className="p-4">Contact</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Direction</th>
              <th className="p-4">Due date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {(debts || []).map((debt: any) => {
              const contact = contacts?.find(
                (item: any) => item.id === debt.contact_id
              )

              return (
                <tr key={debt.id} className="border-b last:border-0">
                  <td className="p-4">{contact?.name || "Unknown"}</td>

                  <td className="p-4">
                    {Number(debt.amount).toLocaleString()} {debt.currency}
                  </td>

                  <td className="p-4">
                    {debt.direction === "they_owe_me"
                      ? "They owe me"
                      : "I owe them"}
                  </td>

                  <td className="p-4">
                    {debt.due_date
                      ? new Date(debt.due_date).toLocaleDateString()
                      : "-"}
                  </td>

                  <td className="p-4 capitalize">{debt.status}</td>

                  <td className="p-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/debts/${debt.id}`)}
                        className="text-blue-600"
                      >
                        View
                      </button>

                      <button
                        onClick={() => openEdit(debt)}
                        className="text-green-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          if (confirm("Delete this debt?")) {
                            deleteMutation.mutate(debt.id)
                          }
                        }}
                        className="text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}

            {(debts || []).length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  No debts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={open} close={closeModal}>
        <h2 className="text-xl font-semibold mb-5">
          {selected ? "Edit Debt" : "Add Debt"}
        </h2>

        <DebtForm
          key={selected?.id || "new"}
          contacts={contacts || []}
          defaultValues={selected}
          submit={saveDebt}
          close={closeModal}
        />
      </Modal>
    </div>
  )
}
