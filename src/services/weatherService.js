import { useFetch } from "@/composables/useFetch";

export async function fetchWeather(city) {
  const coordsUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt`;

  const {
    data: geoData,
    error: geoError,
    refetch: fetchGeo,
  } = useFetch(coordsUrl);

  await fetchGeo();
  if (geoError.value) throw new Error("Falha ao obter as coordenadas");
  if (!geoData.value?.results?.length) throw new Error("Cidade não encontrada");

  const { latitude, longitude, name, country } = geoData.value.results[0];

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;

  const {
    data: weatherData,
    error: weatherError,
    refetch: weatherRefetch,
  } = useFetch(weatherUrl);

  await weatherRefetch();

  if (weatherError.value) throw new Error("Falha ao obter a meteorologia");
  return { ...weatherData.value, resolvedName: name, country };
}
