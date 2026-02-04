import axios from "axios";

export function createApi(token) {
  return axios.create({
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
}
