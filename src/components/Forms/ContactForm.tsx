
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const contactSchema = z.object({
  name: z.string().min(2, "Enter the contact name"),
  phone: z.string().min(1, "Enter a phone number"),
  email: z.string(),
  note: z.string(),
  folder_id: z.string(),
})

export default function ContactForm({
  folders,
  defaultValues,
  submit,
  close,
  openFolder,
}: any) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: defaultValues || {
      name: "",
      phone: "",
      email: "",
      note: "",
      folder_id: "",
    },
  })

  async function addFolder() {
    const folder = await openFolder()

    if (folder?.id) {
      setValue("folder_id", folder.id)
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
      <div>
        <label className="block mb-1 text-sm font-medium">Name</label>
        <input
          {...register("name")}
          className="w-full border rounded-lg p-3"
          placeholder="Contact name"
        />
        <p className="text-red-500 text-sm">{errors.name?.message as string}</p>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Phone</label>
        <input
          {...register("phone")}
          className="w-full border rounded-lg p-3"
          placeholder="Phone number"
        />
        <p className="text-red-500 text-sm">{errors.phone?.message as string}</p>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Email</label>
        <input
          type="email"
          {...register("email")}
          className="w-full border rounded-lg p-3"
          placeholder="Email"
        />
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Folder</label>
        <select {...register("folder_id")} className="w-full border rounded-lg p-3">
          <option value="">No folder</option>

          {folders?.map((folder: any) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={addFolder}
          className="text-blue-600 text-sm mt-2"
        >
          + Add Folder
        </button>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Note</label>
        <textarea
          {...register("note")}
          className="w-full border rounded-lg p-3"
          rows={3}
          placeholder="Write a note"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={close} className="px-5 py-2 border rounded-lg">
          Cancel
        </button>

        <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
          Save Contact
        </button>
      </div>
    </form>
  )
}
