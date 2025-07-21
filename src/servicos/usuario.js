import { http } from "./configuracao.js";

export default {
  registrar: ({ nome, email, senha }) => {
    return http.post("/usuarios", {
      nome,
      email,
      senha,
    });
  },
};
