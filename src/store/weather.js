import { defineStore } from "pinia";
import { fetchWeather } from "@/services/weatherService";

export const useWeatherStore = defineStore("weather", {
  state: () => ({
    city: "Lisboa",
    cityName: "Lisboa",
    country: "",
    current: null,
    daily: [],
    loading: false,
    error: "",
  }),

  actions: {
    setCity(newCity) {
      this.city = newCity;
    },

    async loadWeather(city = "Lisboa") {
      this.loading = true;
      this.error = "";
      try {
        const data = await fetchWeather(city);
        this.city = city;
        this.cityName = data.resolvedName || city;
        this.country = data.country || "";
        this.current = {
          temperature: data.current_weather.temperature,
          weatherCode: data.current_weather.weathercode,
          windspeed: data.current_weather.windspeed,
          time: data.current_weather.time,
        };

        this.daily = data.daily.time.map((date, i) => ({
          date,
          tempMax: data.daily.temperature_2m_max[i],
          tempMin: data.daily.temperature_2m_min?.[i],
          code: data.daily.weathercode[i],
        }));
      } catch (error) {
        this.error = error.message || "Falha ao obter os dados";
      } finally {
        this.loading = false;
      }
    },
  },
});
