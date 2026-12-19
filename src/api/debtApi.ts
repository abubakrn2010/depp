import api from "./axios"

export async function getDebts(params?: any) {
  const { data } = await api.get("/debts", { params })
  return data
}

export async function addDebt(debt: any) {
  const { data } = await api.post("/debts", debt)
  return data
}

export async function editDebt(id: string, debt: any) {
  const { data } = await api.patch(`/debts/${id}`, debt)
  return data
}

export async function deleteDebt(id: string) {
  const { data } = await api.delete(`/debts/${id}`)
  return data
}

export async function getDebt(id: string) {
  const { data } = await api.get(`/debts/${id}`)
  return data
}