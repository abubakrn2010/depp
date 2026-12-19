import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "react-router"
import { getContacts, addContact, editContact, deleteContact } from "../../api/contactApi"
import { getFolders } from "../../api/folderApi"
import Modal from "../../components/UI/Modal"
import Loading from "../../components/UI/Loading"
import ContactForm from "../../components/Forms/ContactForm"

export default function Contacts() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data: contacts, isLoading } = useQuery({
    queryKey: ["contacts"],
    queryFn: () => getContacts(),
  })

  const { data: folders } = useQuery({
    queryKey: ["folders"],
    queryFn: getFolders,
  })

  const addMutation = useMutation({
    mutationFn: addContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      setOpen(false)
    },
  })

  const editMutation = useMutation({
    mutationFn: (values: any) => editContact(selected.id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] })
      setOpen(false)
      setSelected(null)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] })
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
    },
  })

  if (isLoading) return <Loading />

  function saveContact(values: any) {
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
          <h1 className="text-2xl font-bold">Contacts</h1>
          <p className="text-gray-500 mt-1">Manage your contacts</p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          + Add Contact
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Folder</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {(contacts || []).map((contact: any) => {
              const folder = folders?.find(
                (item: any) => item.id === contact.folder_id
              )

              return (
                <tr key={contact.id} className="border-b last:border-0">
                  <td className="p-4 font-medium">{contact.name}</td>
                  <td className="p-4">{contact.phone || "-"}</td>
                  <td className="p-4">{contact.email || "-"}</td>
                  <td className="p-4">{folder?.name || "-"}</td>
                  <td className="p-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/contacts/${contact.id}`)}
                        className="text-blue-600"
                      >
                        View
                      </button>

                      <button
                        onClick={() => {
                          setSelected({
                            ...contact,
                            folder_id: contact.folder_id || "",
                          })
                          setOpen(true)
                        }}
                        className="text-green-600"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          if (confirm("Delete this contact?")) {
                            deleteMutation.mutate(contact.id)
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

            {(contacts || []).length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-500">
                  No contacts found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={open} close={closeModal}>
        <h2 className="text-xl font-semibold mb-5">
          {selected ? "Edit Contact" : "Add Contact"}
        </h2>

        <ContactForm
          folders={folders || []}
          defaultValues={selected}
          submit={saveContact}
          close={closeModal}
        />
      </Modal>
    </div>
  )
}