import { useFetch } from "@/composables/useFetch";

const API_KEY = import.meta.env.VITE_GNEWS_KEY;

export async function fetchNews(country = "pt") {
  if (!API_KEY) {
    throw new Error(
      "GNews API key is missing. Add VITE_GNEWS_KEY to your .env file at the project root and restart the dev server.",
    );
  }

  const url = `https://gnews.io/api/v4/top-headlines?country=${country}&max=5&token=${API_KEY}`;

  const { data, error, refetch } = useFetch(url);

  await refetch();

  if (error.value) throw new Error(error.value);

  return data.value?.articles || [];
}
