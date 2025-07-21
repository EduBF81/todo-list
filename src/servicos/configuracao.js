import axios from "axios";

export const http = axios.create({
  baseURL: "http://localhost:3000", // URL base da API
  timeout: 10000, // Tempo limite de requisição em milissegundos
})