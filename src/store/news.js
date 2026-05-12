import { defineStore } from "pinia";
import { fetchNews } from "@/services/newsService";

export const useNewsStore = defineStore("news", {
  state: () => ({
    articles: [],
    loading: false,
    error: "",
  }),

  actions: {
    async loadNews(country = "pt") {
      this.loading = true;
      this.error = "";

      try {
        const data = await fetchNews(country);
        this.articles = data;
      } catch (err) {
        this.error = err.message || "Failed to fetch news.";
      } finally {
        this.loading = false;
      }
    },
  },
});
