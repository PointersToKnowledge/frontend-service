export const API_ENDPOINTS = {
  // root relative paths - these will be proxied by Vite
  // see vite.config.ts
  GRACE_SERVICE: '',
  GRAPH_SERVICE: '',
  AUTH_SERVICE: '',
};

export const GRACE_ENDPOINTS = {
  GRACES: '/graces',
  GRACE_BY_ID: (id: number | string) => `/graces/${id}`,
  TAGS: '/graces/tags',
  REMOVE_TAG: (graceId: number | string, tag: string) => `/graces/${graceId}/tags/${tag}`,
};

export const GRAPH_ENDPOINTS = {
  NODES: '/graphs/nodes',
  CONNECTIONS: (id: number | string) => `/graphs/${id}/connections`,
  CONNECTION: (fromId: number | string, toId: number | string) => `/graphs/${fromId}/connections/${toId}`,
};

export const AUTH_ENDPOINTS = {
  REGISTER: '/register',
  LOGIN: '/login',
  VALIDATE: '/validate',
  LOGOUT: 'logout'
};