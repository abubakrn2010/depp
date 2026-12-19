import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { getUser, editUser } from "../../api/userApi"
import Loading from "../../components/UI/Loading"

const profileSchema = z.object({
  name: z.string().min(2, "Enter your name"),
})

export default function Profile() {
  const [edit, setEdit] = useState(false)
  const queryClient = useQueryClient()

  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    values: {
      name: user?.name || "",
    },
  })

  const editMutation = useMutation({
    mutationFn: (values: any) => editUser(values.name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] })
      setEdit(false)
    },
  })

  if (isLoading) return <Loading />

  function saveProfile(values: any) {
    editMutation.mutate(values)
  }

  function cancelEdit() {
    reset({ name: user?.name || "" })
    setEdit(false)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Profile & Settings</h1>
      <p className="text-gray-500 mt-1">Manage your account information</p>

      <div className="bg-white border rounded-xl p-6 mt-7 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Personal information</h2>

          {!edit && (
            <button
              onClick={() => setEdit(true)}
              className="text-blue-600"
            >
              Edit profile
            </button>
          )}
        </div>

        {edit ? (
          <form
            onSubmit={handleSubmit(saveProfile)}
            className="flex flex-col gap-4"
          >
            <div>
              <label className="block mb-1 text-sm font-medium">Name</label>
              <input
                {...register("name")}
                className="w-full border rounded-lg p-3"
              />
              <p className="text-red-500 text-sm">
                {errors.name?.message as string}
              </p>
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <input
                value={user?.email || ""}
                disabled
                className="w-full border rounded-lg p-3 bg-gray-100"
              />
            </div>

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={cancelEdit}
                className="border rounded-lg px-5 py-2"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={editMutation.isPending}
                className="bg-blue-600 text-white rounded-lg px-5 py-2"
              >
                {editMutation.isPending ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-sm text-gray-500">Name</p>
              <p className="font-medium mt-1">{user?.name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium mt-1">{user?.email}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}