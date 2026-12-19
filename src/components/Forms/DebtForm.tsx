import { useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const debtSchema = z.object({
  contact_id: z.string().min(1, "Select a contact"),
  direction: z.string().min(1),
  amount: z.string().min(1, "Enter an amount"),
  currency: z.string().min(1),
  description: z.string(),
  due_date: z.string(),
})

export default function DebtForm({
  contacts,
  defaultValues,
  submit,
  close,
}: any) {
  const [error, setError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(debtSchema),
    defaultValues: defaultValues || {
      contact_id: "",
      direction: "they_owe_me",
      amount: "",
      currency: "USD",
      description: "",
      due_date: "",
    },
  })

  function saveDebt(data: any) {
    setError("")

    if (Number(data.amount) <= 0) {
      setError("Amount must be greater than zero")
      return
    }

    submit({
      ...data,
      amount: Number(data.amount),
      currency: data.currency.toUpperCase(),
      due_date: data.due_date || null,
    })
  }

  return (
    <form onSubmit={handleSubmit(saveDebt)} className="flex flex-col gap-4">
      <div>
        <label className="block mb-1 text-sm font-medium">Contact</label>

        <select
          {...register("contact_id")}
          className="w-full border rounded-lg p-3"
        >
          <option value="">Select contact</option>

          {contacts?.map((contact: any) => (
            <option key={contact.id} value={contact.id}>
              {contact.name}
            </option>
          ))}
        </select>

        <p className="text-red-500 text-sm">
          {errors.contact_id?.message as string}
        </p>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Direction</label>

        <select
          {...register("direction")}
          className="w-full border rounded-lg p-3"
        >
          <option value="they_owe_me">They owe me</option>
          <option value="i_owe_them">I owe them</option>
        </select>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Amount</label>

        <input
          type="number"
          step="0.01"
          {...register("amount")}
          className="w-full border rounded-lg p-3"
          placeholder="Enter amount"
        />

        <p className="text-red-500 text-sm">
          {errors.amount?.message as string}
        </p>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Currency</label>

        <input
          {...register("currency")}
          className="w-full border rounded-lg p-3"
          placeholder="USD"
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Description</label>

        <textarea
          {...register("description")}
          className="w-full border rounded-lg p-3"
          placeholder="Description"
          rows={3}
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Due date</label>

        <input
          type="date"
          {...register("due_date")}
          className="w-full border rounded-lg p-3"
        />
      </div>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="flex justify-end gap-3 mt-2">
        <button
          type="button"
          onClick={close}
          className="px-5 py-2 rounded-lg border"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-blue-600 text-white"
        >
          Save Debt
        </button>
      </div>
    </form>
  )
}