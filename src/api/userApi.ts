import api from "./axios"

export async function getUser() {
  const { data } = await api.get("/users/me")
  return data
}

export async function editUser(name: string) {
  const { data } = await api.patch("/users/me", { name })
  return data
}