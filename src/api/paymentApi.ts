import api from "./axios"

export async function getPayments(debtId: string) {
  const { data } = await api.get(`/debts/${debtId}/payments`)
  return data
}

export async function addPayment(debtId: string, payment: any) {
  const { data } = await api.post(`/debts/${debtId}/payments`, payment)
  return data
}