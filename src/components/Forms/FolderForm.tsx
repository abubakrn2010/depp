
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const folderSchema = z.object({
  name: z.string().min(2, "Enter folder name"),
  color: z.string().min(1, "Select a color"),
})

export default function FolderForm({ defaultValues, submit, close }: any) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(folderSchema),
    defaultValues: defaultValues || {
      name: "",
      color: "#2563eb",
    },
  })

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
      <div>
        <label className="block mb-1 text-sm font-medium">Folder name</label>
        <input
          {...register("name")}
          className="w-full border rounded-lg p-3"
          placeholder="Folder name"
        />
        <p className="text-red-500 text-sm">{errors.name?.message as string}</p>
      </div>

      <div>
        <label className="block mb-1 text-sm font-medium">Color</label>
        <input
          type="color"
          {...register("color")}
          className="w-full h-12 border rounded-lg p-2"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button type="button" onClick={close} className="px-5 py-2 border rounded-lg">
          Cancel
        </button>

        <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
          Save Folder
        </button>
      </div>
    </form>
  )
}
