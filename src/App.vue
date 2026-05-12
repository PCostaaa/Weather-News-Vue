<script setup>
import { computed, onMounted } from "vue";
import { useWeatherStore } from "./store/weather";
import { useNewsStore } from "./store/news";

import WeatherSearch from "./components/weather/WeatherSearch.vue";
import CurrentWeatherCard from "./components/weather/CurrentWeatherCard.vue";
import ForecastStrip from "./components/weather/ForecastStrip.vue";
import NewsList from "./components/news/NewsList.vue";

const weather = useWeatherStore();
const news = useNewsStore();

onMounted(() => {
  weather.loadWeather("Lisboa");
  news.loadNews("pt");
});

function handleSearch(city) {
  weather.loadWeather(city);
}

const greeting = computed(() => {
  const h = new Date().getHours();
  if (h < 6) return "Boa noite,";
  if (h < 12) return "Bom dia,";
  if (h < 18) return "Boa tarde,";
  return "Boa noite";
});

const todayLabel = computed(() =>
  new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }),
);
</script>

<template>
  <v-app>
    <div class="app-backdrop" aria-hidden="true" />

    <v-main class="app-main">
      <v-container fluid class="py-6 py-md-10 px-4 px-md-8 content-wrapper">
        <!-- Hero header -->
        <header class="dashboard-header fade-up mb-8">
          <div>
            <div class="text-overline text-medium-emphasis mb-1">
              {{ todayLabel }}
            </div>
            <h1 class="text-h3 font-weight-bold gradient-text mb-1">
              {{ greeting }}
            </h1>
            <p class="text-body-1 text-medium-emphasis mb-0">
              O teu resumo diário de meteorologia e notícias.
            </p>
          </div>

          <v-chip
            v-if="weather.cityName"
            variant="elevated"
            color="white"
            class="location-chip"
            prepend-icon="mdi-map-marker"
          >
            <span class="font-weight-medium">
              {{ weather.cityName
              }}<span v-if="weather.country">, {{ weather.country }}</span>
            </span>
          </v-chip>
        </header>

        <v-row align="start" justify="center" class="dashboard-grid">
          <!-- WEATHER -->
          <v-col cols="12" md="7" lg="6" class="pa-3">
            <v-card class="glass pa-5 pa-md-6 rounded-xl fade-up" elevation="0">
              <div class="d-flex align-center justify-space-between mb-5">
                <div class="d-flex align-center">
                  <div class="section-icon section-icon--weather">
                    <v-icon icon="mdi-weather-partly-cloudy" size="22" />
                  </div>
                  <h2 class="text-h6 font-weight-bold mb-0 ml-3">
                    Meteorologia
                  </h2>
                </div>
                <v-btn
                  icon="mdi-refresh"
                  variant="text"
                  size="small"
                  :loading="weather.loading"
                  aria-label="Atualizar meteorologia"
                  @click="weather.loadWeather(weather.city)"
                />
              </div>

              <weather-search v-model="weather.city" @search="handleSearch" />

              <v-skeleton-loader
                v-if="weather.loading"
                type="article, list-item-three-line"
                class="mt-5 bg-transparent"
              />

              <v-alert
                v-else-if="weather.error"
                type="error"
                variant="tonal"
                class="mt-5 rounded-lg"
                icon="mdi-alert-circle-outline"
              >
                {{ weather.error }}
              </v-alert>

              <template v-else>
                <current-weather-card
                  v-if="weather.current"
                  class="mt-6 mb-5"
                  :city-name="weather.cityName"
                  :country="weather.country"
                  :current="weather.current"
                />
                <forecast-strip :days="weather.daily" />
              </template>
            </v-card>
          </v-col>

          <!-- NEWS -->
          <v-col cols="12" md="5" lg="6" class="pa-3">
            <v-card class="glass pa-5 pa-md-6 rounded-xl fade-up" elevation="0">
              <div class="d-flex align-center justify-space-between mb-5">
                <div class="d-flex align-center">
                  <div class="section-icon section-icon--news">
                    <v-icon icon="mdi-newspaper-variant-outline" size="22" />
                  </div>
                  <h2 class="text-h6 font-weight-bold mb-0 ml-3">
                    Notícias em Destaque
                  </h2>
                </div>
                <v-btn
                  icon="mdi-refresh"
                  variant="text"
                  size="small"
                  :loading="news.loading"
                  aria-label="Atualizar notícias"
                  @click="news.loadNews('pt')"
                />
              </div>

              <v-skeleton-loader
                v-if="news.loading"
                type="list-item-avatar-three-line, list-item-avatar-three-line, list-item-avatar-three-line"
                class="bg-transparent"
              />

              <news-list v-else :articles="news.articles" :error="news.error" />
            </v-card>
          </v-col>
        </v-row>

        <footer class="text-center text-caption text-medium-emphasis mt-10">
          Powered by Open-Meteo &middot; GNews
        </footer>
      </v-container>
    </v-main>
  </v-app>
</template>

<style scoped>
.app-main {
  position: relative;
  z-index: 1;
  min-height: 100vh;
}
.content-wrapper {
  max-width: 1320px;
  margin: 0 auto;
}
.dashboard-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  color: #0f172a;
}
.dashboard-header :deep(.text-overline) {
  color: rgba(15, 23, 42, 0.6) !important;
  letter-spacing: 0.12em;
  font-weight: 600;
}
.dashboard-header p {
  color: rgba(15, 23, 42, 0.7) !important;
}
.gradient-text {
  background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #db2777 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  letter-spacing: -0.02em;
}
.location-chip {
  box-shadow: 0 6px 16px -8px rgba(15, 23, 42, 0.25) !important;
  border: 1px solid rgba(15, 23, 42, 0.08) !important;
  color: #0f172a !important;
}
.section-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}
.section-icon--weather {
  background: linear-gradient(135deg, #4f8cff 0%, #8b5cf6 100%);
  box-shadow: 0 6px 14px -6px rgba(99, 102, 241, 0.55);
}
.section-icon--news {
  background: linear-gradient(135deg, #ec4899 0%, #f97316 100%);
  box-shadow: 0 6px 14px -6px rgba(236, 72, 153, 0.55);
}
.dashboard-grid > .v-col:nth-child(2) .glass {
  animation-delay: 0.1s;
}
</style>
