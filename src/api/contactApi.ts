import api from "./axios"

export async function getContacts(folder_id?: string) {
  const { data } = await api.get("/contacts", {
    params: folder_id ? { folder_id } : {},
  })

  return data
}

export async function addContact(contact: any) {
  const { data } = await api.post("/contacts", contact)
  return data
}

export async function editContact(id: string, contact: any) {
  const { data } = await api.patch(`/contacts/${id}`, contact)
  return data
}

export async function deleteContact(id: string) {
  const { data } = await api.delete(`/contacts/${id}`)
  return data
}

export async function getContact(id: string) {
  const { data } = await api.get(`/contacts/${id}`)
  return data
}