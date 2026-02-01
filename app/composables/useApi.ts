import { useAuthStore } from "~/stores/auth";

export const useApi = async (url: string, options: any = {}) => {
  const config = useRuntimeConfig();
  const auth = useAuthStore();

  return await $fetch(url, {
    baseURL: config.public.apiBase,
    headers: {
      ...(auth.token
        ? { Authorization: `Bearer ${auth.token}` }
        : {}),
      ...options.headers,
    },
    ...options,
  });
};
