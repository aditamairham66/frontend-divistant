import { defineStore } from "pinia";
import { useApi } from "~/composables/useApi";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    isLoggedIn: false,
    token: null as string | null,
  }),

  actions: {
    async login(email: string, password: string) {
      const res : any = await useApi("/auth/login", {
        method: "POST",
        body: { email, password },
      });

      this.token = res.token;
      this.isLoggedIn = true;
    },

    async logout() {
      await useApi("/auth/logout", { method: "GET" });

      this.token = null;
      this.isLoggedIn = false;

      navigateTo("/login");
    },
  },
});
