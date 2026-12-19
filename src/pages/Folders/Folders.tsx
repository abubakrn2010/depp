import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router"
import { getFolders, addFolder, editFolder, deleteFolder } from "../../api/folderApi"
import Modal from "../../components/UI/Modal"
import Loading from "../../components/UI/Loading"
import FolderForm from "../../components/Forms/FolderForm"

export default function Folders() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data: folders, isLoading } = useQuery({
    queryKey: ["folders"],
    queryFn: getFolders,
  })

  const addMutation = useMutation({
    mutationFn: addFolder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] })
      setOpen(false)
    },
  })

  const editMutation = useMutation({
    mutationFn: (values: any) => editFolder(selected.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] })
      setOpen(false)
      setSelected(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["folders"] })
      queryClient.invalidateQueries({ queryKey: ["contacts"] })
    },
  })

  if (isLoading) return <Loading />

  function saveFolder(values: any) {
    if (selected) {
      editMutation.mutate(values)
    } else {
      addMutation.mutate(values)
    }
  }

  function closeModal() {
    setOpen(false)
    setSelected(null)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-7">
        <div>
          <h1 className="text-2xl font-bold">Folders</h1>
          <p className="text-gray-500 mt-1">Organize your contacts</p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Folder
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {(folders || []).map((folder: any) => (
          <div
            key={folder.id}
            className="bg-white border rounded-xl p-5"
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg"
                  style={{ backgroundColor: folder.color || "#2563eb" }}
                ></div>

                <h2 className="font-semibold">{folder.name}</h2>
              </div>

              <button
                onClick={() => {
                  setSelected(folder)
                  setOpen(true)
                }}
                className="text-green-600"
              >
                Edit
              </button>
            </div>

            <button
              onClick={() => navigate(`/folders/${folder.id}`)}
              className="text-blue-600 mt-6"
            >
              Open folder →
            </button>

            <button
              onClick={() => {
                if (confirm("Delete this folder?")) {
                  deleteMutation.mutate(folder.id)
                }
              }}
              className="block text-red-600 mt-4"
            >
              Delete
            </button>
          </div>
        ))}

        {(folders || []).length === 0 && (
          <p className="text-gray-500">No folders found.</p>
        )}
      </div>

      <Modal open={open} close={closeModal}>
        <h2 className="text-xl font-semibold mb-5">
          {selected ? "Edit Folder" : "Add Folder"}
        </h2>

        <FolderForm
          defaultValues={selected}
          submit={saveFolder}
          close={closeModal}
        />
      </Modal>
    </div>
  )
}