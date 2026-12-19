import { useState } from "react"
import { useParams, useNavigate } from "react-router"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getDebt } from "../../api/debtApi"
import { getPayments, addPayment } from "../../api/paymentApi"
import { getContact } from "../../api/contactApi"
import Loading from "../../components/UI/Loading"

export default function DebtDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")

  const { data: debt, isLoading } = useQuery({
    queryKey: ["debt", id],
    queryFn: () => getDebt(id!),
    enabled: !!id,
  })

  const { data: payments } = useQuery({
    queryKey: ["payments", id],
    queryFn: () => getPayments(id!),
    enabled: !!id,
  })

  const { data: contact } = useQuery({
    queryKey: ["contact", debt?.contact_id],
    queryFn: () => getContact(debt.contact_id),
    enabled: !!debt?.contact_id,
  })

  const paymentMutation = useMutation({
    mutationFn: () =>
      addPayment(id!, {
        amount: Number(amount),
        note,
        paid_at: new Date().toISOString(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["payments", id] })
      queryClient.invalidateQueries({ queryKey: ["debt", id] })
      queryClient.invalidateQueries({ queryKey: ["debts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      setAmount("")
      setNote("")
    },
  })

  if (isLoading) return <Loading />

  return (
    <div>
      <button
        onClick={() => navigate("/debts")}
        className="text-blue-600 mb-5"
      >
        ← Back to debts
      </button>

      <div className="bg-white border rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6">Debt details</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500 text-sm">Contact</p>
            <p className="font-semibold">{contact?.name || "Unknown"}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Amount</p>
            <p className="font-semibold">
              {Number(debt?.amount).toLocaleString()} {debt?.currency}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Direction</p>
            <p className="font-semibold">
              {debt?.direction === "they_owe_me"
                ? "They owe me"
                : "I owe them"}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Status</p>
            <p className="font-semibold capitalize">{debt?.status}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Due date</p>
            <p className="font-semibold">
              {debt?.due_date
                ? new Date(debt.due_date).toLocaleDateString()
                : "-"}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Description</p>
            <p className="font-semibold">{debt?.description || "-"}</p>
          </div>
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="text-xl font-semibold mb-5">Add payment</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            paymentMutation.mutate()
          }}
          className="flex flex-col md:flex-row gap-3"
        >
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            className="border rounded-lg p-3"
            required
          />

          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Note"
            className="border rounded-lg p-3 flex-1"
          />

          <button
            type="submit"
            disabled={paymentMutation.isPending}
            className="bg-blue-600 text-white rounded-lg px-5 py-3"
          >
            {paymentMutation.isPending ? "Saving..." : "Add payment"}
          </button>
        </form>
      </div>

      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="text-xl font-semibold mb-5">Payment history</h2>

        {(payments || []).length === 0 ? (
          <p className="text-gray-500">No payments yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b text-gray-500">
                  <th className="py-3">Amount</th>
                  <th className="py-3">Note</th>
                  <th className="py-3">Date</th>
                </tr>
              </thead>

              <tbody>
                {(payments || []).map((payment: any) => (
                  <tr key={payment.id} className="border-b last:border-0">
                    <td className="py-4">
                      {Number(payment.amount).toLocaleString()} {debt?.currency}
                    </td>
                    <td className="py-4">{payment.note || "-"}</td>
                    <td className="py-4">
                      {payment.paid_at
                        ? new Date(payment.paid_at).toLocaleDateString()
                        : "-"}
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