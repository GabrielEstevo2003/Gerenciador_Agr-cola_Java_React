import axios from 'axios';

// URL base da sua API (ajuste para o endereço correto do backend)
const API_BASE_URL = 'http://localhost:8080/api-gerenciamento-agricola';

// Endpoints
const ENDPOINTS = {
  AUTH: `${API_BASE_URL}/autenticacao`,
  MAPAS: `${API_BASE_URL}/mapas`,
  TEMPO: `${API_BASE_URL}/temp`,
  INSUMOS: `${API_BASE_URL}/insumos`,
  HISTORICO: `${API_BASE_URL}/historico`,
  LOGS: `${API_BASE_URL}/logs`,
  SECOES: `${API_BASE_URL}/secoes`,
  ATIVIDADES: `${API_BASE_URL}/atividades`,
  VEICULOS: `${API_BASE_URL}/veiculos`,
  INSIGHTS: `${API_BASE_URL}/insights`,
};

// Instância do Axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Adiciona token automaticamente (se existir no localStorage)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // Mostra alerta ou snackbar
        alert("Sessão expirada. Faça login novamente.");

        // Remove token
        localStorage.removeItem('token');

        // Redireciona para login
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Métodos específicos
export const AuthService = {
  login: (data) => api.post(`${ENDPOINTS.AUTH}/login`, data),
  register: (data) => api.post(`${ENDPOINTS.AUTH}/cadastrar`, data),
  verificarDisponibilidade: (data) => api.post(`${ENDPOINTS.AUTH}/disponibilidade`, data),
};

export const MapasService = {
  listar: () => api.get(ENDPOINTS.MAPAS),
  salvar: (data) => api.post(ENDPOINTS.MAPAS, data, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  atualizar: (id, data) => api.put(`${ENDPOINTS.MAPAS}/${id}`, data, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  }),
  deletar: (id) => api.delete(`${ENDPOINTS.MAPAS}/${id}`),
  download: (id) => `${ENDPOINTS.MAPAS}/download/${id}`,
};

export const InsumosService = {
  listar: () => api.get(ENDPOINTS.INSUMOS),
  salvar: (data) => api.post(ENDPOINTS.INSUMOS, data),
  atualizar: (id, data) => api.put(`${ENDPOINTS.INSUMOS}/${id}`, data),
  deletar: (id) => api.delete(`${ENDPOINTS.INSUMOS}/${id}`)
};

export const SecoesService = {
  listar: () => api.get(ENDPOINTS.SECOES),
  salvar: (data) => api.post(ENDPOINTS.SECOES, data),
  atualizar: (id, data) => api.put(`${ENDPOINTS.SECOES}/${id}`, data),
  deletar: (id) => api.delete(`${ENDPOINTS.SECOES}/${id}`)
};

export const ClimaService = {
  obterPrevisao: (cidade) => api.get(`${ENDPOINTS.TEMPO}/${cidade}`)
};

export const HistoricoService = {
  listarPorSecao: (idSecao) => api.get(`${ENDPOINTS.HISTORICO}/secao/${idSecao}`),
  listar: () => api.get(ENDPOINTS.HISTORICO),
  salvar: (data) => api.post(ENDPOINTS.HISTORICO, data),
  deletar: (id) => api.delete(`${ENDPOINTS.HISTORICO}/${id}`)
};

export const LogsService = {
  listar: () => api.get(ENDPOINTS.LOGS),
  listarPorUsuario: (idUsuario) => api.get(`${ENDPOINTS.LOGS}/${idUsuario}`)
};

export const AtividadesService = {
  listar: () => api.get(ENDPOINTS.ATIVIDADES),
  salvar: (data) => api.post(ENDPOINTS.ATIVIDADES, data),
  atualizar: (id, data) => api.put(`${ENDPOINTS.ATIVIDADES}/${id}`, data),
  deletar: (id) => api.delete(`${ENDPOINTS.ATIVIDADES}/${id}`)
};

export const VeiculoService = {
  listar: () => api.get(ENDPOINTS.VEICULOS),
  salvar: (data) => api.post(ENDPOINTS.VEICULOS, data),
  atualizar: (id, data) => api.put(`${ENDPOINTS.VEICULOS}/${id}`, data),
  deletar: (id) => api.delete(`${ENDPOINTS.VEICULOS}/${id}`)
};

export const GeminiService = {
  perguntar: () => api.get(ENDPOINTS.INSIGHTS),
};

export default api;
