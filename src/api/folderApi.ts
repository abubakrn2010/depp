import api from "./axios"

export async function getFolders() {
  const { data } = await api.get("/folders")
  return data
}

export async function addFolder(folder: any) {
  const { data } = await api.post("/folders", folder)
  return data
}

export async function editFolder(id: string, folder: any) {
  const { data } = await api.patch(`/folders/${id}`, folder)
  return data
}

export async function deleteFolder(id: string) {
  const { data } = await api.delete(`/folders/${id}`)
  return data
}

export async function getFolder(id: string) {
  const { data } = await api.get(`/folders/${id}`)
  return data
}