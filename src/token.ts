export function saveToken(accessToken: string, refreshToken: string) {
  localStorage.setItem("access_token", accessToken)
  localStorage.setItem("refresh_token", refreshToken)
}

export function getToken() {
  return localStorage.getItem("access_token")
}

export function removeToken() {
  localStorage.removeItem("access_token")
  localStorage.removeItem("refresh_token")
}